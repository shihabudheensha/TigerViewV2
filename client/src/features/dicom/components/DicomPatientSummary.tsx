import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
    faUser,
    faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import type { Patient } from "../../patients/types";
import { calculateAge } from "../../../utils/ageUtils";
import { formatPhoneNumber } from "react-phone-number-input";
import { useNavigate } from "react-router-dom";

interface PatientOverviewProps {
    patient: Patient;
}
export default function DicomPatientSummary({
    patient,
}: PatientOverviewProps) {
    
    const navigate = useNavigate();

    return (

        <section className="dicom-patient-summary">

            <div className="dicom-patient-avatar">
                <FontAwesomeIcon icon={faUser} />
            </div>


            <div className="dicom-patient-basic">

                <h1 className="name-limit">
                    {patient.firstName} {patient.lastName}
                </h1>
                <strong>
                    {patient.patientCode}
                </strong>

            </div>


            <div className="dicom-patient-field">

                <span>
                    DOB
                </span>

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
            <div className="dicom-patient-field">
                <span>
                    Mobile
                </span>
                <strong className="dicom-primary-value">
                    {patient.mobileNo ?
                        formatPhoneNumber(patient.mobileNo) : "N/A"}
                </strong>

            </div>
            <div className="dicom-patient-back">

                <button
                    type="button"
                    className="dicom-outline-button"
                    onClick={() => navigate(`/patients/${patient.id}`)}
                >

                    <FontAwesomeIcon icon={faArrowLeft} />

                    Back to Patient Details

                </button>

            </div>

        </section>
    )
}
