import type { DicomFileUploadStatus } from "../../constants/dicomUpload";

export interface CreateUploadGroupRequest {
  patientId: number;
  totalFiles: number;
}

export interface CreateUploadGroupResponse {
  uploadGroupId: number;
}

export interface UploadDicomFileResult {
  fileName: string;
  status: "Uploaded" | "Rejected";
  reason: string | null;
}

export interface UploadDicomBatchRequest {
  uploadGroupId: number;
  files: File[];
}
export interface UploadDicomBatchResponse {
  uploadGroupId: number;
  files: UploadDicomFileResult[];
}

export interface DicomUploadFile {
  file: File;
  status: DicomFileUploadStatus;
  reason: string | null;
}

export interface DicomFile {
  id: number;
  sopInstanceUid: string;
  fileName: string;
  thumbnailPath: string | null;
  seriesId: number | null;
  seriesName: string | null;
  seriesNumber: number | null;
}
