import type { UploadItem } from "../types";

import FileCard from "./FileCard";

interface Props {
  files: UploadItem[];

  cancelFile: (id: string) => void;

  retryFile: (id: string) => void;

  removeFile: (id: string) => void;
}

const FileList = ({
  files,

  cancelFile,

  retryFile,

  removeFile,
}: Props) => {
  if (files.length === 0) {
    return (
      <div
        className="

        mt-10

        py-16

        text-center

        border

        border-dashed

        border-gray-200

        rounded-2xl

        "
      >
        <div className="text-5xl">📂</div>

        <h2
          className="

          mt-4

          text-xl

          font-semibold

          text-gray-700

          "
        >
          No Files Uploaded
        </h2>

        <p
          className="

          mt-2

          text-gray-500

          "
        >
          Drag & Drop files or click above to browse
        </p>
      </div>
    );
  }

  return (
    <div
      className="

      mt-8

      bg-white

      rounded-2xl

      "
    >
      {files.map((item) => (
        <FileCard
          key={item.id}
          item={item}
          cancelFile={cancelFile}
          retryFile={retryFile}
          removeFile={removeFile}
        />
      ))}
    </div>
  );
};

export default FileList;
