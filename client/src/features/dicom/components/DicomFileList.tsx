import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFile,
  faXmark,
  faCircleCheck,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";

interface DicomFileListProps {
  files: File[];
  onRemoveFile: (file: File) => void;
  onClearFiles: () => void;
  isUploading: boolean;
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) {
    return "0 Bytes";
  }

  const units = ["Bytes", "KB", "MB", "GB"];

  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  const size = bytes / Math.pow(1024, index);

  return `${size.toFixed(1)} ${units[index]}`;
};

export default function DicomFileList({
  files,
  onRemoveFile,
  onClearFiles,
  isUploading,
}: DicomFileListProps) {
  const totalSize = files.reduce((total, file) => total + file.size, 0);

  return (
    <section className="dicom-upload-card dicom-files-card">
      <div className="dicom-section-header">
        <div className="dicom-step-title">
          <span className="dicom-step-number">2</span>

          <h2>Selected Files ({files.length})</h2>
        </div>

        <div className="dicom-selected-summary">
          <span>
            {files.length} files selected ({formatFileSize(totalSize)})
          </span>

          {files.length > 0 && !isUploading && (
            <button
              type="button"
              className="dicom-clear-button"
              onClick={onClearFiles}
              disabled={files.length === 0}
            >
              Clear All
              <FontAwesomeIcon icon={faTrashCan} />
            </button>
          )}
        </div>
      </div>

      {files.length === 0 ? (
        <div className="dicom-no-files">No DICOM files selected.</div>
      ) : (
        <>
          {/* Files Table */}

          <div className="dicom-files-table-wrapper">
            <table className="dicom-files-table">
              <thead>
                <tr>
                  <th>File Name</th>

                  <th>Size</th>

                  <th>Status</th>

                  <th></th>
                </tr>
              </thead>

              <tbody>
                {files.map((file) => (
                  <tr key={`${file.name}-${file.lastModified}`}>
                    <td>
                      <div className="dicom-file-name">
                        <span className="dicom-file-icon valid">
                          <FontAwesomeIcon icon={faFile} />
                        </span>
                        {file.name}
                      </div>
                    </td>

                    <td>{formatFileSize(file.size)}</td>

                    <td>
                      <span className="dicom-file-status valid">
                        <FontAwesomeIcon icon={faCircleCheck} />
                        Valid
                      </span>
                    </td>

                    <td>
                      {!isUploading && (
                        <button
                          type="button"
                          className="dicom-remove-file"
                          onClick={() => onRemoveFile(file)}
                          aria-label={`Remove ${file.name}`}
                        >
                          <FontAwesomeIcon icon={faXmark} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
