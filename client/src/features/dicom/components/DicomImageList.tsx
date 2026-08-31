import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import type { DicomFile } from "../dicomTypes";
import { API_BASE_URL } from "../../../constants/api";

interface DicomImageListProps {
  files: DicomFile[];
  selectedFileId: number | null;
  onSelect: (fileId: number) => void;
}

export default function DicomImageList({
  files,
  selectedFileId,
  onSelect,
}: DicomImageListProps) {
  return (
    <aside className="tv-dicom-series-panel">
      <div className="tv-dicom-panel-title">
        <span>Dicom Images</span>

        <FontAwesomeIcon icon={faChevronDown} />
      </div>

      {/* IMAGE LIST */}
      <div className="tv-dicom-image-list">
        {files.map((file, index) => {
          const isSelected = file.id === selectedFileId;

          return (
            <div
              key={file.id}
              className={`tv-dicom-image-row ${isSelected ? "active" : ""}`}
              onClick={() => onSelect(file.id)}
            >
              <span className="tv-dicom-image-number">{index + 1}</span>

              <div className="tv-dicom-thumb">
                {file.thumbnailPath && (
                  <img
                    src={`${API_BASE_URL}/Dicom/images/${file.id}/thumbnail`}
                    loading="lazy"
                    alt={`DICOM ${file.id}`}
                  />
                )}
              </div>

              <div className="tv-dicom-image-info">
                <strong>{file.seriesNumber ?? ""}</strong>

                <span>CR</span>

                <span className="name-limit">{file.seriesName}</span>

                <span>256 x 256</span>
              </div>

              {isSelected && <span className="tv-dicom-selected-dot"></span>}
            </div>
          );
        })}
      </div>

      {/* LOAD MORE 
      <button type="button" className="tv-dicom-load-more">
        <span>Load More</span>

        <FontAwesomeIcon icon={faChevronDown} />
      </button>*/}
    </aside>
  );
}
