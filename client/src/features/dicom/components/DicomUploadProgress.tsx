import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSpinner,
  faCircleCheck,
  faCircle,
  faCircleInfo,
  faXmark,
  faCloudArrowUp,
  faCircleXmark,
  faClockRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import type { DicomUploadFile } from "../dicomTypes";
import {
  DICOM_FILE_UPLOAD_STATUS,
  type DicomFileUploadStatus,
} from "../../../constants/dicomUpload";
import { formatFileSize } from "../../../utils/fileUtils";

interface DicomUploadProgressProps {
  dicomUploadFiles: DicomUploadFile[];
  onUploadFiles: () => void;
  isUploading: boolean;
}
export default function DicomUploadProgress({
  dicomUploadFiles,
  onUploadFiles,
  isUploading,
}: DicomUploadProgressProps) {
  const uploadedCount = dicomUploadFiles.filter(
    (dicomUploadFile) =>
      dicomUploadFile.status === DICOM_FILE_UPLOAD_STATUS.UPLOADED,
  ).length;

  const rejectedCount = dicomUploadFiles.filter(
    (dicomUploadFile) =>
      dicomUploadFile.status === DICOM_FILE_UPLOAD_STATUS.REJECTED,
  ).length;

  const completedCount = uploadedCount + rejectedCount;

  const processedCount = uploadedCount + rejectedCount;

  const progress =
    dicomUploadFiles.length > 0
      ? Math.round((completedCount / dicomUploadFiles.length) * 100)
      : 0;

  const getStatusIcon = (status: DicomFileUploadStatus) => {
    switch (status) {
      case DICOM_FILE_UPLOAD_STATUS.QUEUED:
        return faCircle;

      case DICOM_FILE_UPLOAD_STATUS.UPLOADING:
        return faSpinner;

      case DICOM_FILE_UPLOAD_STATUS.UPLOADED:
        return faCircleCheck;

      case DICOM_FILE_UPLOAD_STATUS.REJECTED:
        return faCircleXmark;
     case DICOM_FILE_UPLOAD_STATUS.PENDING:
        return faClockRotateLeft;
    }
  };
  const getStatusClass = (status: DicomFileUploadStatus) => {
    switch (status) {
      case DICOM_FILE_UPLOAD_STATUS.UPLOADED:
        return "completed";

      case DICOM_FILE_UPLOAD_STATUS.UPLOADING:
        return "uploading";

      case DICOM_FILE_UPLOAD_STATUS.REJECTED:
        return "rejected";

      default:
        return "queued";
    }
  };
  const getStatusTextClass = (status: DicomFileUploadStatus) => {
    switch (status) {
      case DICOM_FILE_UPLOAD_STATUS.UPLOADED:
        return "completed-text";

      case DICOM_FILE_UPLOAD_STATUS.UPLOADING:
        return "uploading-text";

      case DICOM_FILE_UPLOAD_STATUS.REJECTED:
        return "rejected-text";

      default:
        return "";
    }
  };

  return (
    <section className="dicom-upload-card dicom-progress-card">
      <div className="dicom-section-header">
        <div className="dicom-step-title">
          <span className="dicom-step-number">3</span>

          <h2>Upload Progress</h2>
        </div>
      </div>

      {/* Progress Header */}

      <div className="dicom-progress-header">
        <span>
          {processedCount} of {dicomUploadFiles.length} files processed
        </span>

        <strong>{progress}%</strong>
      </div>

      <div className="dicom-progress-bar">
        <div
          className="dicom-progress-value"
          style={{
            width: `${progress}%`,
          }}
        ></div>
      </div>

      {/* File Progress List */}

      <div className="dicom-progress-files">
        {dicomUploadFiles.map((dicomUploadFile) => (
          <div
            key={`${dicomUploadFile.file.name}-${dicomUploadFile.file.lastModified}`}
            className="dicom-progress-file"
          >
            <span
              className={`dicom-progress-status ${getStatusClass(dicomUploadFile.status)}`}
            >
              <FontAwesomeIcon
                icon={getStatusIcon(dicomUploadFile.status)}
                spin={
                  dicomUploadFile.status === DICOM_FILE_UPLOAD_STATUS.UPLOADING
                }
              />
            </span>

            <span className="dicom-progress-file-name">
              {dicomUploadFile.file.name}
            </span>

            <span className="dicom-progress-size">
              {formatFileSize(dicomUploadFile.file.size)}
            </span>

            <span
              className={`dicom-progress-state ${getStatusTextClass(dicomUploadFile.status)}`}
            >
              {dicomUploadFile.status}
            </span>
          </div>
        ))}
      </div>

      {/* Upload Warning */}

      <div className="dicom-upload-warning">
        <FontAwesomeIcon icon={faCircleInfo} />
        Please do not close or refresh the page during upload.
      </div>

      {/* Upload Actions */}
      <div className="dicom-upload-actions">
        <button type="button" className="dicom-cancel-button">
          <FontAwesomeIcon icon={faXmark} />
          Cancel Upload
        </button>

        <button
          type="button"
          className="dicom-upload-valid-button"
          onClick={onUploadFiles}
          disabled={isUploading}
        >
          <FontAwesomeIcon
            icon={isUploading ? faSpinner : faCloudArrowUp}
            spin={isUploading}
          />

          {isUploading ? "Uploading..." : "Upload Files"}
        </button>
      </div>
    </section>
  );
}
