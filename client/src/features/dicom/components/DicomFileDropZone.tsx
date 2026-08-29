import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCloudArrowUp,
  faFolderOpen,
  faCircleQuestion,
} from "@fortawesome/free-solid-svg-icons";
import { useRef, useState } from "react";

interface DicomFileDropZoneProps {
  onFilesSelected: (files: File[]) => void;
}

export default function DicomFileDropZone({
  onFilesSelected,
}: DicomFileDropZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const processFiles = (files: File[]) => {
    const dicomFiles = files.filter((file) => {
      return file.name.toLowerCase().endsWith(".dcm");
    });

    if (dicomFiles.length === 0) {
      return;
    }

    onFilesSelected(dicomFiles);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    processFiles(files);

    // Allows selecting the same file again
    event.target.value = "";
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    setIsDragging(true);
  };
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    setIsDragging(false);

    const files = Array.from(event.dataTransfer.files);

    processFiles(files);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <section className="dicom-upload-card">
      <div className="dicom-section-header">
        <div className="dicom-step-title">
          <span className="dicom-step-number">1</span>

          <h2>Select DICOM files</h2>
        </div>

        <span className="dicom-section-hint">Upload multiple .dcm files</span>
      </div>

      {/* Drop Zone */}

      <div
        className={`dicom-drop-zone ${
          isDragging ? "dicom-drop-zone-dragging" : ""
        }`}
        id="dicomDropZone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="dicom-upload-cloud">
          <FontAwesomeIcon icon={faCloudArrowUp} />
        </div>

        <div className="dicom-drop-title">Drag &amp; drop DICOM files here</div>

        <div className="dicom-drop-or">or</div>

        <button
          type="button"
          className="dicom-choose-button"
          onClick={openFilePicker}
        >
          <FontAwesomeIcon icon={faFolderOpen} />
          Choose Files
        </button>

        <input
          ref={fileInputRef}
          type="file"
          id="dicomFileInput"
          className="dicom-file-input"
          multiple
          accept=".dcm"
          onChange={handleFileChange}
        />
      </div>

      <div className="dicom-upload-note">
        Supported formats: DICOM (.dcm) files. Maximum file size: 2 GB per file.
        Maximum total size: 10 GB.
        <FontAwesomeIcon icon={faCircleQuestion} />
      </div>
    </section>
  );
}
