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
import SendToPacsModal from "../../dicom/components/SendToPacsModal";
import type { SendDicomToPacsResponse } from "../../dicom/dicomTypes";
import SendToPacsResultModal from "../../dicom/components/SendToPacsResultModal";

export default function PatientImagesPage() {
  const { patientId, uploadGroupId } = useParams();
  const [selectedFileId, setSelectedFileId] = useState<number | null>(null);
  const [selectedFileIds, setSelectedFileIds] = useState<number[]>([]);
  const [isPacsModalOpen, setIsPacsModalOpen] = useState(false);
  const [pacsSendResult, setPacsSendResult] =
    useState<SendDicomToPacsResponse | null>(null);
  const [isPacsResultModalOpen, setIsPacsResultModalOpen] = useState(false);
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

  const handleFileSelection = (fileId: number) => {
    setSelectedFileIds((prev) =>
      prev.includes(fileId)
        ? prev.filter((id) => id !== fileId)
        : [...prev, fileId],
    );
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
        selectedFileIds={selectedFileIds}
        onSendToPacs={() => setIsPacsModalOpen(true)}
      />

      <div className="tv-dicom-layout">
        {/* LEFT SERIES PANEL */}
        <DicomImageList
          files={dicomFiles}
          selectedFileId={activeFileId}
          onSelect={setSelectedFileId}
          selectedFileIds={selectedFileIds}
          onFileSelection={handleFileSelection}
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

      {isPacsModalOpen && (
        <SendToPacsModal
          selectedFileIds={selectedFileIds}
          onClose={() => setIsPacsModalOpen(false)}
          onSendComplete={(result) => {
            setPacsSendResult(result);
            setSelectedFileIds([]);
            setIsPacsModalOpen(false);
            setIsPacsResultModalOpen(true);
          }}
        />
      )}

      {isPacsResultModalOpen && (
        <SendToPacsResultModal
          result={pacsSendResult}
          onClose={() => setIsPacsResultModalOpen(false)}
        />
      )}
    </div>
  );
}
