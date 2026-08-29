import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUser,
    faCloudArrowUp,
    faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import type { Patient } from "../../types";
import { calculateAge } from "../../../../utils/ageUtils";
import { formatPhoneNumber } from "../../../../utils/mobileNumberUtils";
import { formatDateTime } from "../../../../utils/dateUtils";
import { useNavigate } from "react-router-dom";

interface PatientOverviewProps {
    patient: Patient;
}

export default function PatientOverview({
    patient,
}: PatientOverviewProps) {

    const navigate = useNavigate();

    return (

        <section className="tv-patient-details-overview">

            <div className="tv-patient-details-main">

                <div className="tv-patient-details-avatar">
                    <FontAwesomeIcon icon={faUser} />
                </div>

                <div className="tv-patient-details-info">

                    <div className="tv-patient-details-name-row">

                        <h1 className="name-limit"> {patient.firstName} {patient.lastName}</h1>

                        <span className="tv-patient-active-status">
                            <span></span>
                            Active
                        </span>

                    </div>

                    <div className="tv-patient-details-columns">

                        <div className="tv-patient-details-column">

                            <div className="tv-patient-detail-row">
                                <span>Patient ID</span>

                                <strong className="tv-patient-id-value">
                                    {patient.patientCode}
                                </strong>
                            </div>

                            <div className="tv-patient-detail-row">
                                <span>Date of Birth</span>

                                <strong>
                                    {new Date(
                                        patient.dateOfBirth
                                    ).toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                    <small> ( {calculateAge(patient.dateOfBirth)} Y )</small>
                                </strong>
                            </div>

                            <div className="tv-patient-detail-row">
                                <span>Gender</span>

                                <strong className="tv-patient-gender">
                                    {patient.genderName}
                                </strong>
                            </div>

                            <div className="tv-patient-detail-row">
                                <span>Blood Group</span>

                                <strong>
                                    {patient.bloodGroupName ?? "N/A"}
                                </strong>
                            </div>

                        </div>


                        <div className="tv-patient-details-column">

                            <div className="tv-patient-detail-row">
                                <span>Mobile Number</span>

                                <strong className="tv-patient-id-value">
                                    {patient.mobileNo ?
                                        formatPhoneNumber(patient.mobileNo) : "N/A"}
                                </strong>
                            </div>
                            <div className="tv-patient-detail-row">
                                <span>Address</span>

                                <strong>
                                    {patient.address ?? "N/A"}
                                </strong>
                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* ACTIONS */}

            <div className="tv-patient-details-actions">

                <div className="tv-patient-actions-title">
                    Actions
                </div>

                <div className="tv-patient-action-buttons">

                    <button
                        type="button"
                        className="tv-btn tv-btn-outline"
                         onClick={() => navigate("/patients")}
                    >
                        <FontAwesomeIcon icon={faArrowLeft} />
                        Back to Patients 
                    </button>

                    <button
                        type="button"
                        className="tv-btn tv-btn-primary"
                        onClick={() => navigate(`/patients/${patient.id}/dicom/upload`)}
                    >
                        <FontAwesomeIcon icon={faCloudArrowUp} />
                        Upload DICOM
                    </button>

                </div>


                <div className="tv-patient-created-details">

                    <div>
                        <span>Created On</span>

                        <strong>
                            {formatDateTime(patient.createdOn)}
                        </strong>
                    </div>

                    <div>
                        <span>Created By</span>

                        <strong>
                            Admin User
                        </strong>
                    </div>

                </div>

            </div>

        </section>
    )
}
