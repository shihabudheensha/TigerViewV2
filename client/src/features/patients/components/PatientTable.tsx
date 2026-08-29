import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPen,
    faTrash,
    faEye,
} from "@fortawesome/free-solid-svg-icons";

import type { Patient, PatientListItem } from "../types";
import { calculateAge } from "../../../utils/ageUtils";
import { formatPhoneNumber } from "../../../utils/mobileNumberUtils";
import { useNavigate } from "react-router-dom";

interface PatientTableProps {
    patients: PatientListItem[];
    isAdmin: boolean,
    onEdit: (patientId: number) => void;
    onDelete: (patient: Patient) => void;
}

export default function PatientTable({
    patients,
    isAdmin,
    onEdit,
    onDelete,
}: PatientTableProps) {

    const navigate = useNavigate();

    return (

        <table className="tv-table patient-table">

            <thead>
                <tr>
                    <th>Patient</th>
                    <th>Patient ID</th>
                    <th>Gender</th>
                    <th>Date of Birth</th>
                    <th>Mobile</th>
                    <th>Studies</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody id="patientsTable">

                {patients.map((patient) => (


                    <tr key={patient.id}>

                        <td
                            data-label="Patient"
                            className="patient-main-cell"
                        >

                            <div className="patient-info">

                                <div className="patient-avatar blue">
                                    {patient.firstName.charAt(0)}
                                    {patient.lastName.charAt(0)}
                                </div>

                                <div>

                                    <div className="patient-name">
                                        {patient.firstName}{" "}
                                        {patient.lastName}
                                    </div>

                                    <div className="patient-age">
                                        {calculateAge(patient.dateOfBirth)} years
                                    </div>

                                </div>

                            </div>

                        </td>


                        <td data-label="Patient ID">

                            <span className="patient-id">
                                {patient.patientCode}
                            </span>

                        </td>


                        <td data-label="Gender">
                            {patient.genderName}
                        </td>


                        <td data-label="Date of Birth">
                            {new Date(
                                patient.dateOfBirth
                            ).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                            })}
                        </td>


                        <td data-label="Mobile">
                            {formatPhoneNumber(patient.mobileNo)}
                        </td>


                        <td data-label="Studies">

                            <span className="study-count">
                                {patient.numberOfStudies}
                            </span>

                        </td>


                        <td data-label="Actions">

                            <div className="tv-actions">

                                <button
                                    type="button"
                                    className="tv-icon-btn patient-view-btn"
                                    title="View patient"
                                    onClick={() => navigate(`/patients/${patient.id}`)}
                                >
                                    <FontAwesomeIcon icon={faEye} />
                                </button>

                                {
                                    isAdmin && (
                                        <>
                                            <button
                                                type="button"
                                                className="tv-icon-btn tv-icon-btn-edit"
                                                title="Edit patient"
                                                onClick={() => onEdit(patient.id)}
                                            >
                                                <FontAwesomeIcon icon={faPen} />
                                            </button>


                                            <button
                                                type="button"
                                                className="tv-icon-btn tv-icon-btn-delete"
                                                title="Deactivate patient"
                                                onClick={() => onDelete(patient)}
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>

                                        </>
                                    )
                                }

                            </div>

                        </td>

                    </tr>
                ))}


            </tbody>

        </table>
    )
}
