import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faExpand,
  faHand,
  faMagnifyingGlassMinus,
  faMagnifyingGlassPlus,
} from "@fortawesome/free-solid-svg-icons";
export default function DicomToolbar() {
  return (
    <div className="tv-dicom-floating-tools">
      {/* Pan */}
      <button type="button" className="active" aria-label="Pan">
        <FontAwesomeIcon icon={faHand} />
      </button>

      {/* Pointer
      <button type="button" aria-label="Pointer">
        <FontAwesomeIcon icon={faArrowPointer} />
      </button> */}

      {/* Zoom Out */}
      <button type="button" aria-label="Zoom Out">
        <FontAwesomeIcon icon={faMagnifyingGlassMinus} />
      </button>

      {/* Zoom In */}
      <button type="button" aria-label="Zoom In">
        <FontAwesomeIcon icon={faMagnifyingGlassPlus} />
      </button>

      {/* Actual Size 
      <button type="button" aria-label="Actual Size">
        1:1
      </button>*/}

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
