import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faImages,
  faCheck,
  faEye,
  faChevronDown,
  faFolderOpen,
} from "@fortawesome/free-solid-svg-icons";
import type { GetPatientDicomUploadsResponse } from "../../types";
import { formatDateTime } from "../../../../utils/dateUtils";
import {
  DICOM_UPLOAD_SORT_ORDER,
  type DicomUploadSortOrder,
} from "../../../../constants/dicomUpload";
import Pagination from "../../../../components/Pagination";

interface PatientUploadHistoryProps {
  uploads: GetPatientDicomUploadsResponse;
  sortOrder: DicomUploadSortOrder;
  pageSize: number;
  pageNumber: number;
  onSortOrderChange: (sortOrder: DicomUploadSortOrder) => void;
  onPageChange: (PageNumber: number) => void;
  onViewImages: (uploadGroupId: number) => void;
}

export default function PatientUploadHistory({
  uploads,
  sortOrder,
  pageSize,
  pageNumber,
  onSortOrderChange,
  onPageChange,
  onViewImages,
}: PatientUploadHistoryProps) {
  const uploadItems = uploads?.items ?? [];

  const totalCount = uploads?.totalCount ?? 0;
  const totalPages = Math.ceil(totalCount / pageSize);
  const startItem = totalCount === 0 ? 0 : (pageNumber - 1) * pageSize + 1;
  const endItem = Math.min(pageNumber * pageSize, totalCount);

  if (uploadItems.length === 0) {
    return (
      <section className="tv-patient-upload-history">
        <div className="patient-empty-state">
          <FontAwesomeIcon icon={faFolderOpen} />

          <h3>No DICOM uploads yet</h3>

          <p>DICOM images uploaded for this patient will appear here.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* UPLOAD HISTORY */}

      <div className="tv-patient-upload-history">
        <div className="tv-patient-upload-header">
          <div>
            <h2>Upload History</h2>

            <p>
              DICOM images grouped by single upload action performed by a user
              for a patient
            </p>
          </div>

          <div className="tv-patient-sort">
            <span>Sort By:</span>

            <select
              value={sortOrder}
              onChange={(event) =>
                onSortOrderChange(event.target.value as DicomUploadSortOrder)
              }
            >
              <option value={DICOM_UPLOAD_SORT_ORDER.NEWEST}>
                Newest First
              </option>
              <option value={DICOM_UPLOAD_SORT_ORDER.OLDEST}>
                Oldest First
              </option>
            </select>
          </div>
        </div>

        {uploadItems.map((upload) => (
          <div key={upload.uploadGroupId} className="tv-patient-upload-item">
            <div className="tv-patient-upload-icon">
              <FontAwesomeIcon icon={faCalendarDays} />
            </div>

            <div className="tv-patient-upload-info">
              <div className="tv-patient-upload-date">
                {formatDateTime(upload.uploadedAt)}
              </div>

              <div className="tv-patient-upload-user">
                Uploaded by {upload.uploadedBy}
              </div>
            </div>

            <div className="tv-patient-image-count">
              <FontAwesomeIcon icon={faImages} />
              {upload.successfulFiles} Images
            </div>

            <div className="tv-patient-pacs-status">
              <FontAwesomeIcon icon={faCheck} />
              Sent to PACS
            </div>

            <button
              type="button"
              className="tv-patient-view-images"
              onClick={() => onViewImages(upload.uploadGroupId)}
            >
              <FontAwesomeIcon icon={faEye} />
              View Images
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
          </div>
        ))}

        {/* UPLOAD ITEM 1 */}

        {/* PAGINATION */}
        <div className="tv-patient-upload-pagination">
          <div className="tv-patient-pagination-info">
            Showing {startItem} to {endItem} of {totalCount} uploads
          </div>
          <Pagination
            pageNumber={pageNumber}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      </div>
    </>
  );
}
