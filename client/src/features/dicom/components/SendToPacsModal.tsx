import { faImage, faServer, faUpload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  useGetAvailablePacsServersQuery,
  useSendDicomToPacsMutation,
} from "../dicomApi";
import { useState } from "react";
import type { SendDicomToPacsResponse } from "../dicomTypes";
interface SendToPacsModalProps {
  selectedFileIds: number[];
  onClose: () => void;
  onSendComplete: (result: SendDicomToPacsResponse) => void;
}
export default function SendToPacsModal({
  selectedFileIds,
  onClose,
  onSendComplete,
}: SendToPacsModalProps) {
  const {
    data: pacsServers = [],
    isLoading,
    isError,
  } = useGetAvailablePacsServersQuery();

  const [sendDicomToPacs, { isLoading: isSending }] =
    useSendDicomToPacsMutation();

  const [selectedPacsServerId, setSelectedPacsServerId] = useState<
    number | null
  >(null);

  const effectiveSelectedPacsServerId =
    selectedPacsServerId ?? pacsServers[0]?.id ?? null;

  const handleSendToPacs = async () => {
    if (
      effectiveSelectedPacsServerId === null ||
      selectedFileIds.length === 0 ||
      isSending
    ) {
      return;
    }

    try {
      const result = await sendDicomToPacs({
        pacsServerId: effectiveSelectedPacsServerId,
        dicomImageIds: selectedFileIds,
      }).unwrap();

      onSendComplete(result);
    } catch (error) {
      console.error("Failed to send DICOM images to PACS:", error);
    }
  };

  return (
    <div className="tv-pacs-modal-overlay">
      <div className="tv-pacs-modal">
        {/* Modal Header */}
        <div className="tv-pacs-modal-header">
          <div className="tv-pacs-modal-title-wrapper">
            <div className="tv-pacs-modal-icon">
              <span>
                <FontAwesomeIcon icon={faUpload} />
              </span>
            </div>

            <div>
              <h2>Send to PACS</h2>
              <p>Send the selected DICOM images to a PACS server.</p>
            </div>
          </div>

          <button
            className="tv-pacs-modal-close"
            type="button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Selected Images Summary */}
        <div className="tv-pacs-selected-summary">
          <div className="tv-pacs-summary-icon">
            <span>
              <FontAwesomeIcon icon={faImage} />
            </span>
          </div>

          <div className="tv-pacs-summary-content">
            <strong>{selectedFileIds.length} images selected</strong>

            <span>These images will be sent to the selected PACS server.</span>
          </div>
        </div>

        {/* PACS Selection */}
        <div className="tv-pacs-selection-section">
          <label className="tv-pacs-section-title">Select PACS Server</label>

          {/* PACS List */}
          <div className="tv-pacs-server-list">
            {isLoading ? (
              <div className="tv-pacs-state">
                <span className="tv-pacs-spinner" />
                <span>Loading PACS servers...</span>
              </div>
            ) : isError ? (
              <div className="tv-pacs-state tv-pacs-error">
                <span>Failed to load PACS servers.</span>
              </div>
            ) : pacsServers.length === 0 ? (
              <div className="tv-pacs-state">
                <span>No PACS servers available.</span>
              </div>
            ) : (
              pacsServers.map((server) => (
                <label
                  key={server.id}
                  className={`tv-pacs-server-item ${server.id === effectiveSelectedPacsServerId ? "selected" : ""}`}
                  onClick={() => setSelectedPacsServerId(server.id)}
                >
                  <input type="radio" name="pacs-server" />

                  <span className="tv-pacs-radio"></span>

                  <div className="tv-pacs-server-icon">
                    <span>
                      <FontAwesomeIcon icon={faServer} />
                    </span>
                  </div>

                  <div className="tv-pacs-server-info">
                    <strong>{server.name}</strong>
                    <span>{server.pacsServerAddress}</span>
                  </div>

                  <div className="tv-pacs-server-status online">
                    <span className="tv-status-dot"></span>
                    Online
                  </div>
                </label>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="tv-pacs-modal-footer">
          <button
            type="button"
            className="tv-pacs-btn tv-pacs-btn-secondary"
            onClick={onClose}
            disabled={isSending}
          >
            Cancel
          </button>

          <button
            type="button"
            className="tv-pacs-btn tv-pacs-btn-primary"
            onClick={handleSendToPacs}
            disabled={
              isLoading ||
              isError ||
              pacsServers.length === 0 ||
              effectiveSelectedPacsServerId === null ||
              selectedFileIds.length === 0 ||
              isSending
            }
          >
            <span className="tv-upload-icon">
              <FontAwesomeIcon icon={faUpload} />
            </span>
            {isSending ? "Sending..." : "Send To PACS"}
          </button>
        </div>
      </div>
    </div>
  );
}
