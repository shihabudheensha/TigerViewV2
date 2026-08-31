import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faExpand,
  faHand,
  faMagnifyingGlass,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import {
  DICOM_TOOLS,
  type DicomActiveTool,
} from "../../../constants/dicomTools";

interface DicomToolbarProps {
  activeTool: DicomActiveTool;
  onToolChange: (tool: DicomActiveTool) => void;
  onReset:() => void;
}

export default function DicomToolbar({
  activeTool,
  onToolChange,
  onReset,
}: DicomToolbarProps) {
  return (
    <div className="tv-dicom-floating-tools">
      {/* Pan */}
      <button
        type="button"
        aria-label="Pan"
        className={activeTool === DICOM_TOOLS.PAN ? "active" : ""}
        onClick={() => onToolChange(DICOM_TOOLS.PAN)}
      >
        <FontAwesomeIcon icon={faHand} />
      </button>

      {/* Pointer
      <button type="button" aria-label="Pointer">
        <FontAwesomeIcon icon={faArrowPointer} />
      </button> */}

      {/* Zoom */}
      <button
        type="button"
        aria-label="Zoom Out"
        className={activeTool === DICOM_TOOLS.ZOOM ? "active" : ""}
        onClick={() => onToolChange(DICOM_TOOLS.ZOOM)}
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </button>

     
      {/* Actual Size */}
      <button type="button" aria-label="Actual Size"
      onClick={() => onReset()}>
        <FontAwesomeIcon icon={faRotateLeft} />
      </button>

      {/* Fullscreen */}
      <button type="button" aria-label="Fullscreen">
        <FontAwesomeIcon icon={faExpand} />
      </button>

      {/* Rotate 
      <button type="button" aria-label="Rotate Left">
        <FontAwesomeIcon icon={faRotateLeft} />
      </button>*/}

      {/* Measurement 
      <button type="button" aria-label="Measurement">
        <FontAwesomeIcon icon={faRuler} />
      </button>*/}

      {/* Window Level 
      <button type="button" aria-label="Window Level">
        <FontAwesomeIcon icon={faSun} />
      </button>*/}
    </div>
  );
}
