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

export interface PacsServer {
  id: number;
  name: string;
  pacsServerAddress: string;
}

export interface SendDicomToPacsRequest {
  pacsServerId: number;
  dicomImageIds: number[];
}

export interface SendDicomToPacsResponse {
  totalSelected: number;
  jobsCreated: number;
  retried: number;
  alreadySent: number;
  alreadyQueued: number;
  notFound: number;

  queuedImageIds: number[];
  retriedImageIds: number[];
  alreadySentImageIds: number[];
  alreadyQueuedImageIds: number[];
  notFoundImageIds: number[];
}
