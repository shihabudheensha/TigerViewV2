import DicomPatientSummary from "../components/DicomPatientSummary";
import DicomFileDropZone from "../components/DicomFileDropZone";
import DicomFileList from "../components/DicomFileList";
import DicomUploadProgress from "../components/DicomUploadProgress";
import { useParams } from "react-router-dom";
import { useGetPatientByIdQuery } from "../../patients/patientsApi";
import { useState } from "react";
import {
  useCreateUploadGroupMutation,
  useUploadDicomBatchMutation,
} from "../dicomApi";
import { createFileBatches } from "../../../utils/createFileBatches";
import type { DicomUploadFile } from "../dicomTypes";
import { DICOM_FILE_UPLOAD_STATUS } from "../../../constants/dicomUpload";
import { api } from "../../../services/api";
import { useAppDispatch } from "../../../store/hooks";

export default function DicomUploadPage() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadFiles, setUploadFiles] = useState<DicomUploadFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const { id } = useParams();
  const patientId = Number(id);
  const dispatch = useAppDispatch();

  const {
    data: patient,
    isLoading,
    isError,
  } = useGetPatientByIdQuery(patientId);

  const [createUploadGroup, { isLoading: isCreatingUploadGroup }] =
    useCreateUploadGroupMutation();

  const [uploadDicomBatch, { isLoading: isUploadingBatch }] =
    useUploadDicomBatchMutation();

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files);
    setUploadFiles(
      files.map((file) => ({
        file,
        status: DICOM_FILE_UPLOAD_STATUS.PENDING,
        reason: null,
      })),
    );
  };

  const handleRemoveFile = (fileToRemove: File) => {
    setSelectedFiles((currentFiles) =>
      currentFiles.filter((file) => file !== fileToRemove),
    );
    setUploadFiles((currentFiles) =>
      currentFiles.filter((item) => item.file !== fileToRemove),
    );
  };

  const handleClearFiles = () => {
    setSelectedFiles([]);
    setUploadFiles([]);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0 || isUploading) {
      return;
    }

    setIsUploading(true);

    setUploadFiles(
      selectedFiles.map((file) => ({
        file,
        status: DICOM_FILE_UPLOAD_STATUS.QUEUED,
        reason: null,
      })),
    );

    try {
      const groupResponse = await createUploadGroup({
        patientId,
        totalFiles: selectedFiles.length,
      }).unwrap();

      const uploadGroupId = groupResponse.uploadGroupId;

      const batches = createFileBatches(selectedFiles, 4);

      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i];

        setUploadFiles((currentFiles) =>
          currentFiles.map((item) =>
            batch.includes(item.file)
              ? {
                  ...item,
                  status: DICOM_FILE_UPLOAD_STATUS.UPLOADING,
                  reason: null,
                }
              : item,
          ),
        );

        console.log(
          `Uploading batch ${i + 1} of ${batches.length}`,
          batch.map((file) => file.name),
        );

        const response = await uploadDicomBatch({
          uploadGroupId,
          files: batch,
        }).unwrap();

        setUploadFiles((currentFiles) =>
          currentFiles.map((item) => {
            const result = response.files.find(
              (result) => result.fileName === item.file.name,
            );

            if (!result) {
              return item;
            }

            return {
              ...item,

              status: result.status,

              reason: result.reason,
            };
          }),
        );

        console.log(`Batch ${i + 1} response:`, response);
      }

      console.log("All batches uploaded successfully.");

      // clear patient dicom upload groups cache
      dispatch(
        api.util.invalidateTags([
          {
            type: "PatientDicomUploads",
            id: patientId,
          },
          {
            type: "PatientDicomSummary",
            id: patientId,
          },
          { type: "Patients", 
            id: "LIST" 
          },
        ]),
      );
    } catch (error) {
      console.error("Failed to create upload group:", error);
    } finally {
      setIsUploading(false);
    }
  };

  if (isLoading) {
    return <div>Loading patient...</div>;
  }

  if (isError || !patient) {
    return <div>Patient not found.</div>;
  }

  return (
    <div className="dicom-upload-content">
      {/*  PATIENT SUMMARY */}
      <DicomPatientSummary patient={patient} />

      {/* MAIN UPLOAD AREA */}

      <div className="dicom-upload-layout">
        <div className="dicom-upload-left">
          {/*  STEP 1 - SELECT FILES */}
          <DicomFileDropZone onFilesSelected={handleFilesSelected} />

          {/*  STEP 2 - SELECTED FILES */}
          <DicomFileList
            files={selectedFiles}
            onRemoveFile={handleRemoveFile}
            onClearFiles={handleClearFiles}
            isUploading={isUploading}
          />
        </div>

        {selectedFiles.length > 0 && (
          <>
            <div className="dicom-upload-right">
              {/* STEP 3 - UPLOAD PROGRESS */}
              <DicomUploadProgress
                dicomUploadFiles={uploadFiles}
                onUploadFiles={handleUpload}
                isUploading={isUploading}
              />

              {/* STEP 4 - VALIDATION SUMMARY 
          <DicomValidationSummary /> */}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
