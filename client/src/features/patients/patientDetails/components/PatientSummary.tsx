import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolderOpen,
  faCalendar,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import type { PatientDicomSummary } from "../../types";
import { formatDateTime } from "../../../../utils/dateUtils";

interface PatientSummaryProps {
  summary: PatientDicomSummary;
}

export default function PatientSummary({ summary }: PatientSummaryProps) {
  return (
    <aside className="tv-patient-details-summary">
      <div className="tv-patient-summary-card">
        <h3>Patient Summary</h3>

        <div className="tv-patient-summary-total">
          <div className="tv-patient-summary-icon">
            <FontAwesomeIcon icon={faFolderOpen} />
          </div>

          <div>
            <strong>{summary.totalImages}</strong>

            <span>Total Images</span>

            <small>Across {summary.totalUploads} uploads</small>
          </div>
        </div>

        <div className="tv-patient-summary-list">
          <div>
            <span>
              <FontAwesomeIcon icon={faCalendar} />
              Total Uploads
            </span>

            <strong>{summary.totalUploads}</strong>
          </div>

          <div>
            <span>
              <FontAwesomeIcon icon={faCalendar} />
              First Upload
            </span>

            <strong>
              {summary?.firstUploadAt
                ? formatDateTime(summary.firstUploadAt)
                : ""}
            </strong>
          </div>

          <div>
            <span>
              <FontAwesomeIcon icon={faClock} />
              Latest Upload
            </span>

            <strong>
                 {summary?.firstUploadAt
                ? formatDateTime(summary.lastUploadAt)
                : ""}
            </strong>
          </div>
        </div>
      </div>
    </aside>
  );
}
