import { useNavigate, useParams } from "react-router-dom";
import PatientOverview from "../components/PatientOverview";
import PatientSummary from "../components/PatientSummary";
import PatientUploadHistory from "../components/PatientUploadHistory";
import {
  useGetPatientByIdQuery,
  useGetPatientDicomSummaryQuery,
  useGetPatientDicomUploadsQuery,
} from "../../patientsApi";
import {
  DICOM_UPLOAD_SORT_ORDER,
  type DicomUploadSortOrder,
} from "../../../../constants/dicomUpload";
import { useState } from "react";

const PatientDetails = () => {
  const { id } = useParams();

  const patientId = Number(id);

  const navigate = useNavigate();

  const [sortOrder, setSortOrder] = useState<DicomUploadSortOrder>(
    DICOM_UPLOAD_SORT_ORDER.NEWEST,
  );

  const [pageNumber, setPageNumber] = useState(1);
  const pageSize = 10;

  const {
    data: patient,
    isLoading,
    isError,
  } = useGetPatientByIdQuery(patientId);

  const { data: dicomSummary } = useGetPatientDicomSummaryQuery(patientId);

  const { data: dicomUploads } = useGetPatientDicomUploadsQuery({
    patientId,
    pageNumber: pageNumber,
    pageSize: pageSize,
    sortOrder: sortOrder,
  });

  if (isLoading) {
    return <div>Loading patient...</div>;
  }

  if (isError || !patient) {
    return <div>Patient not found.</div>;
  }

  return (
    <>
      {/* PATIENT OVERVIEW */}

      <PatientOverview patient={patient} />

      {/* PATIENT WORKSPACE */}

      <section className="tv-patient-details-workspace">
        <div className="tv-patient-details-workspace-body">
          {dicomUploads && (
            <PatientUploadHistory
              uploads={dicomUploads}
              sortOrder={sortOrder}
              pageSize={pageSize}
              pageNumber={pageNumber}
              onSortOrderChange={setSortOrder}
              onPageChange={setPageNumber}
              onViewImages={(uploadGroupId) => {
                navigate(
                  `/patients/${patientId}/upload-groups/${uploadGroupId}/viewer`,
                );
              }}
            />
          )}

          {/* RIGHT SUMMARY */}
          {dicomSummary && <PatientSummary summary={dicomSummary} />}
        </div>
      </section>
    </>
  );
};

export default PatientDetails;
