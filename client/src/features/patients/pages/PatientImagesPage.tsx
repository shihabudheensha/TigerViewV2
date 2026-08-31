import DicomViewport from "../../dicom/components/DicomViewport";
import DicomToolbar from "../../dicom/components/DicomToolbar";
import DicomImageList from "../../dicom/components/DicomImageList";
import DicomOverlay from "../../dicom/components/DicomOverlay";
import DicomViewerTopBar from "../../dicom/components/DicomViewerTopBar";
import { useNavigate, useParams } from "react-router-dom";
import {
  useGetDicomFilesByUploadGroupQuery,
  useGetPatientByIdQuery,
} from "../patientsApi";
import { useState } from "react";
import {
  DICOM_TOOLS,
  type DicomActiveTool,
} from "../../../constants/dicomTools";

export default function PatientImagesPage() {
  const { patientId, uploadGroupId } = useParams();
  const [selectedFileId, setSelectedFileId] = useState<number | null>(null);
  const [activeTool, setActiveTool] = useState<DicomActiveTool | null>(
    DICOM_TOOLS.PAN,
  );
  const [resetView, setResetView] = useState(0);

  const navigate = useNavigate();

  const { data: patient } = useGetPatientByIdQuery(Number(patientId));

  const {
    data: dicomFiles = [],
    isLoading,
    isError,
    error,
  } = useGetDicomFilesByUploadGroupQuery({
    patientId: Number(patientId),
    uploadGroupId: Number(uploadGroupId),
  });

  const activeFileId = selectedFileId ?? dicomFiles[0]?.id ?? null;

  const currentIndex = dicomFiles.findIndex((file) => file.id === activeFileId);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setSelectedFileId(dicomFiles[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < dicomFiles.length - 1) {
      setSelectedFileId(dicomFiles[currentIndex + 1].id);
    }
  };

  const handleBack = () => {
    navigate(`/patients/${patientId}`);
  };

  if (isLoading) {
    return <div>Loading Files...</div>;
  }

  if (isError) {
    return <div>Files not found.</div>;
  }

  if (!isLoading && dicomFiles.length === 0) {
    return (
      <div className="tv-dicom-image-list-empty">No DICOM images found.</div>
    );
  }

  return (
    <div className="tv-dicom-viewer">
      {/* TOP CONTROL BAR */}
      <DicomViewerTopBar
        currentIndex={currentIndex}
        totalImages={dicomFiles.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onBack={handleBack}
      />

      <div className="tv-dicom-layout">
        {/* LEFT SERIES PANEL */}
        <DicomImageList
          files={dicomFiles}
          selectedFileId={activeFileId}
          onSelect={setSelectedFileId}
        />

        {/* CENTER VIEWPORT */}
        <main className="tv-dicom-center">
          <div className="tv-dicom-viewport">
            {activeFileId !== null && (
              <DicomViewport
                fileId={activeFileId}
                activeTool={activeTool}
                resetView={resetView}
              />
            )}

            {patient && <DicomOverlay patient={patient} />}

            {/* FLOATING TOOLBAR */}
            <DicomToolbar
              activeTool={activeTool}
              onToolChange={setActiveTool}
              onReset={() => {
                setResetView((value) => value + 1);
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
