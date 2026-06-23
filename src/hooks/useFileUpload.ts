import { useReducer, useEffect, useCallback, useRef } from "react";

import toast from "react-hot-toast";

import type { UploadItem } from "../types";

import { uploadFile } from "../services/uploadService";

const MAX_CONCURRENT = 3;

type Action =
  | {
      type: "ADD_FILES";

      payload: UploadItem[];
    }
  | {
      type: "START";

      id: string;
    }
  | {
      type: "PROGRESS";

      id: string;

      progress: number;
    }
  | {
      type: "SUCCESS";

      id: string;
    }
  | {
      type: "FAIL";

      id: string;

      error: string;
    }
  | {
      type: "CANCEL";

      id: string;
    }
  | {
      type: "RETRY";

      id: string;
    }
  | {
      type: "REMOVE";

      id: string;
    };

const reducer = (
  state: UploadItem[],

  action: Action,
): UploadItem[] => {
  switch (action.type) {
    case "ADD_FILES":
      return [...state, ...action.payload];

    case "START":
      return state.map((item) =>
        item.id === action.id
          ? {
              ...item,

              status: "uploading",

              progress: 0,

              error: undefined,
            }
          : item,
      );

    case "PROGRESS":
      return state.map((item) =>
        item.id === action.id
          ? {
              ...item,

              progress: action.progress,
            }
          : item,
      );

    case "SUCCESS":
      return state.map((item) =>
        item.id === action.id
          ? {
              ...item,

              status: "success",

              progress: 100,
            }
          : item,
      );

    case "FAIL":
      return state.map((item) =>
        item.id === action.id
          ? {
              ...item,

              status: "error",

              error: action.error,
            }
          : item,
      );

    case "CANCEL":
      return state.map((item) =>
        item.id === action.id
          ? {
              ...item,

              status: "cancelled",
            }
          : item,
      );

    case "RETRY":
      return state.map((item) =>
        item.id === action.id
          ? {
              ...item,

              status: "pending",

              progress: 0,

              error: undefined,
            }
          : item,
      );

    case "REMOVE":
      return state.filter((item) => item.id !== action.id);

    default:
      return state;
  }
};

export const useFileUpload = () => {
  const [files, dispatch] = useReducer(
    reducer,

    [],
  );

  const controllers = useRef<Map<string, AbortController>>(new Map());

  const activeUploads = useRef<Set<string>>(new Set());

  const addFiles = useCallback(
    (selectedFiles: File[]) => {
      const newFiles: UploadItem[] = selectedFiles.map((file) => ({
        id: crypto.randomUUID(),

        file,

        status: "pending",

        progress: 0,
      }));

      dispatch({
        type: "ADD_FILES",

        payload: newFiles,
      });
    },

    [],
  );

  const cancelFile = useCallback(
    (id: string) => {
      const controller = controllers.current.get(id);

      if (controller) {
        controller.abort();
      }
    },

    [],
  );

  const retryFile = useCallback(
    (id: string) => {
      activeUploads.current.delete(id);

      dispatch({
        type: "RETRY",

        id,
      });
    },

    [],
  );

  const removeFile = useCallback(
    (id: string) => {
      activeUploads.current.delete(id);

      controllers.current.delete(id);

      dispatch({
        type: "REMOVE",

        id,
      });
    },

    [],
  );

  const startUpload = useCallback(
    async (item: UploadItem) => {
      if (activeUploads.current.has(item.id)) {
        return;
      }

      activeUploads.current.add(item.id);

      const controller = new AbortController();

      controllers.current.set(
        item.id,

        controller,
      );

      dispatch({
        type: "START",

        id: item.id,
      });

      try {
        await uploadFile(
          item.file,

          {
            signal: controller.signal,

            onProgress: (progress) => {
              dispatch({
                type: "PROGRESS",

                id: item.id,

                progress,
              });
            },
          },
        );

        dispatch({
          type: "SUCCESS",

          id: item.id,
        });

        toast.success(
          `File ${item.file.name}

uploaded successfully!`,
        );
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          dispatch({
            type: "CANCEL",

            id: item.id,
          });

          toast(
            `${item.file.name}

cancelled`,
          );

          return;
        }

        const message =
          error instanceof Error ? error.message : "Upload Failed";

        dispatch({
          type: "FAIL",

          id: item.id,

          error: message,
        });

        toast.error(
          `Failed to upload

${item.file.name}

- ${message}`,
        );
      } finally {
        activeUploads.current.delete(item.id);

        controllers.current.delete(item.id);
      }
    },

    [],
  );

  useEffect(() => {
    const uploadingCount = files.filter(
      (file) => file.status === "uploading",
    ).length;

    const availableSlots = MAX_CONCURRENT - uploadingCount;

    if (availableSlots <= 0) return;

    const pendingFiles = files

      .filter((file) => file.status === "pending")

      .slice(
        0,

        availableSlots,
      );

    pendingFiles.forEach((file) => {
      startUpload(file);
    });
  }, [files, startUpload]);

  return {
    files,

    addFiles,

    cancelFile,

    retryFile,

    removeFile,
  };
};
