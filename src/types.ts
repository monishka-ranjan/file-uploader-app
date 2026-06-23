export type UploadStatus =
  | "pending"
  | "uploading"
  | "success"
  | "error"
  | "cancelled";

export interface UploadItem {
  id: string;

  file: File;

  status: UploadStatus;

  progress: number;

  error?: string;
}