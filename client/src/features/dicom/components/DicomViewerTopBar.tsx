import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faExpand,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";

interface DicomViewerTopBarProps {
  currentIndex: number;
  totalImages: number;
  onPrevious: () => void;
  onNext: () => void;
  onBack: () => void;
  selectedFileIds: number[];
  onSendToPacs: ()=> void;
}

export default function DicomViewerTopBar({
  currentIndex,
  totalImages,
  onPrevious,
  onNext,
  onBack,
  selectedFileIds,
   onSendToPacs,
}: DicomViewerTopBarProps) {
  return (
    <div className="tv-dicom-topbar">
      <button
        type="button"
        className="tv-dicom-btn tv-back-btn"
        onClick={onBack}
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        <span>Back to Patient Details</span>
      </button>

      <div className="tv-dicom-navigation">
        <button
          type="button"
          className="tv-dicom-btn"
          onClick={onPrevious}
          disabled={currentIndex === 0}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Previous</span>
        </button>

        <span className="tv-dicom-counter">
          {" "}
          Image {currentIndex + 1} of {totalImages}
        </span>

        <button
          type="button"
          className="tv-dicom-btn"
          onClick={onNext}
          disabled={currentIndex === totalImages - 1}
        >
          <span>Next</span>
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>

      <div className="tv-dicom-top-actions">
        <button
          className="tv-dicom-btn tv-thumbnail-toggle"
          disabled={selectedFileIds.length === 0}
          onClick={onSendToPacs}
        >
          <FontAwesomeIcon icon={faUpload} />
          <span>
            Send To PACS{" "}
            {selectedFileIds.length > 0 && <>( {selectedFileIds.length} )</>}{" "}
          </span>
        </button>
        <button
          type="button"
          className="tv-dicom-icon-btn"
          aria-label="Fullscreen"
        >
          <FontAwesomeIcon icon={faExpand} />
        </button>
      </div>
    </div>
  );
}
