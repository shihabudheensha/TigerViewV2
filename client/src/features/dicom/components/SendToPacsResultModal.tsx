import {
  faClock,
  faImages,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { SendDicomToPacsResponse } from "../dicomTypes";
interface SendToPacsResultModelProps {
  result: SendDicomToPacsResponse | null;
  onClose: () => void;
}
export default function SendToPacsResultModal({
 result,
  onClose,
}: SendToPacsResultModelProps) {
if (!result) { return null; }
  return (
    <div className="tv-pacs-result-overlay">
      <div className="tv-pacs-result-modal">
        {/* Modal Header */}
        <div className="tv-pacs-result-header">
          <h2>Send to PACS – Results</h2>

          <button
            className="tv-pacs-result-close"
            type="button"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        {/* Success Message */}
        <div className="tv-pacs-result-success">
          <div className="tv-pacs-result-success-icon">✓</div>

          <div>
            <div className="tv-pacs-result-success-title">
              Request processed
            </div>

            <div className="tv-pacs-result-success-text">
              The selected images have been processed for PACS transfer.
            </div>
          </div>
        </div>

        {/* Summary */}
        <section className="tv-pacs-result-section">
          <h3>Summary</h3>

          <div className="tv-pacs-summary-grid">
            {/* Total Selected */}
            <div className="tv-pacs-summary-card tv-summary-neutral">
              <div className="tv-summary-icon">
                <span>
                  <FontAwesomeIcon icon={faImages} />
                </span>
              </div>

              <div className="tv-summary-content">
                <div className="tv-summary-number">{result.totalSelected}</div>
                <div className="tv-summary-label">Total Selected</div>
              </div>
            </div>

            {/* Jobs Created */}
            <div className="tv-pacs-summary-card tv-summary-success">
              <div className="tv-summary-icon">
                <span>✓</span>
              </div>

              <div className="tv-summary-content">
                <div className="tv-summary-number">{result.jobsCreated}</div>
                <div className="tv-summary-label">Jobs Created</div>
              </div>
            </div>

            {/* Retried */}
            <div className="tv-pacs-summary-card tv-summary-info">
              <div className="tv-summary-icon">
                <span>
                  <FontAwesomeIcon icon={faRotateRight} />
                </span>
              </div>

              <div className="tv-summary-content">
                <div className="tv-summary-number">{result.retried}</div>
                <div className="tv-summary-label">Retried</div>
              </div>
            </div>

            {/* Already Sent */}
            <div className="tv-pacs-summary-card tv-summary-success">
              <div className="tv-summary-icon">
                <span>✓</span>
              </div>

              <div className="tv-summary-content">
                <div className="tv-summary-number">{result.alreadySent}</div>
                <div className="tv-summary-label">Already Sent</div>
              </div>
            </div>

            {/* Already Queued */}
            <div className="tv-pacs-summary-card tv-summary-warning">
              <div className="tv-summary-icon">
                <span>
                  <FontAwesomeIcon icon={faClock} />
                </span>
              </div>

              <div className="tv-summary-content">
                <div className="tv-summary-number">{result.alreadyQueued}</div>
                <div className="tv-summary-label">Already Queued</div>
              </div>
            </div>
          </div>
        </section>

        {/* Details 
    <section className="tv-pacs-result-section tv-pacs-details-section">

      <h3>Details by Image</h3>

      <div className="tv-pacs-result-table-wrapper">

        <table className="tv-pacs-result-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Image ID</th>
              <th>Status</th>
              <th>Message</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>1</td>

              <td>
                <span className="tv-image-id">
                  3368
                </span>
              </td>

              <td>
                <span className="tv-image-status tv-status-success">
                  <span className="tv-status-icon">✓</span>
                  Already Sent
                </span>
              </td>

              <td>
                Image is already sent to the selected PACS server.
              </td>
            </tr>

            <tr>
              <td>2</td>

              <td>
                <span className="tv-image-id">
                  3371
                </span>
              </td>

              <td>
                <span className="tv-image-status tv-status-success">
                  <span className="tv-status-icon">✓</span>
                  Already Sent
                </span>
              </td>

              <td>
                Image is already sent to the selected PACS server.
              </td>
            </tr>

            <tr>
              <td>3</td>

              <td>
                <span className="tv-image-id">
                  3372
                </span>
              </td>

              <td>
                <span className="tv-image-status tv-status-warning">
                  <span className="tv-status-icon">◷</span>
                  Already Queued
                </span>
              </td>

              <td>
                Image is already in the transfer queue.
              </td>
            </tr>

            <tr>
              <td>4</td>

              <td>
                <span className="tv-image-id">
                  101
                </span>
              </td>

              <td>
                <span className="tv-image-status tv-status-danger">
                  <span className="tv-status-icon">!</span>
                  Not Found
                </span>
              </td>

              <td>
                Image not found in the system.
              </td>
            </tr>

            <tr>
              <td>5</td>

              <td>
                <span className="tv-image-id">
                  105
                </span>
              </td>

              <td>
                <span className="tv-image-status tv-status-danger">
                  <span className="tv-status-icon">!</span>
                  Not Found
                </span>
              </td>

              <td>
                Image not found in the system.
              </td>
            </tr>

          </tbody>

        </table>

      </div>
    </section>*/}

        {/* Footer */}
        <div className="tv-pacs-result-footer">
          <button
            type="button"
            className="tv-pacs-result-close-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
