export const DICOM_FILE_UPLOAD_STATUS = {
  PENDING: "Pending",
  QUEUED: "Queued",
  UPLOADING: "Uploading",
  UPLOADED: "Uploaded",
  REJECTED: "Rejected",
} as const;

export type DicomFileUploadStatus =
  (typeof DICOM_FILE_UPLOAD_STATUS)[keyof typeof DICOM_FILE_UPLOAD_STATUS];

export const DICOM_UPLOAD_SORT_ORDER = {
  NEWEST: "Newest",
  OLDEST: "Oldest",
} as const;

export type DicomUploadSortOrder =
  (typeof DICOM_UPLOAD_SORT_ORDER)[keyof typeof DICOM_UPLOAD_SORT_ORDER];
