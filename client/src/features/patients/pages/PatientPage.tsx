import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUserInjured,
    faUserPlus,
    faCircleInfo,
    faUserSlash,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import PatientTable from "../components/PatientTable";
import { useDeletePatientMutation, useGetPatientsQuery } from "../patientsApi";
import PatientPagination from "../components/PatientPagination";
import PatientSearch from "../components/PatientSearch";
import PatientFormModal from "../components/PatientFormModal";
import type { Patient } from "../types";
import ConfirmDialog from "../../../components/ConfirmDialog";
import { isFetchBaseQueryError, type ApiError } from "../../../utils/apiError";
import { useAppSelector } from "../../../store/hooks";

export default function PatientPage() {
    const [pageNumber, setPageNumber] = useState(1);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [isPatientFormOpen, setIsPatientFormOpen] = useState(false);
    const [selectedPatientId, setSelectedPatientId] = useState<number | null>(null);
    const [patientToDelete, setPatientToDelete] = useState<Patient | null>(null);
    const [deleteError, setDeleteError] = useState("");

    const pageSize = 5;

    const {
        data,
        isLoading,
        isError,
        error,
    } = useGetPatientsQuery({
        pageNumber,
        pageSize,
        search: debouncedSearch || undefined,
    });

    const totalCount = data?.totalCount ?? 0;
    const totalPages = Math.ceil(totalCount / pageSize);
    const startItem = totalCount === 0 ? 0 : (pageNumber - 1) * pageSize + 1;
    const endItem = Math.min(pageNumber * pageSize, totalCount);

    const currentUser = useAppSelector(
        (state) => state.auth.currentUser
    );
    const isAdmin = currentUser?.roleName === "Admin";

    const patients = data?.items ?? [];

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim());
        }, 300);

        return () => {
            clearTimeout(timer);
        };
    }, [search]);

    const [
        deletePatient,
        { isLoading: isDeletingPatient },
    ] = useDeletePatientMutation();

    const handleDeleteUser = async (patientId: number) => {
        try {
            await deletePatient(patientId).unwrap();
            setPatientToDelete(null);
        } catch (error: unknown) {
            console.error("Failed to delete user:", error);

            if (isFetchBaseQueryError(error)) {
                const apiError = error.data as ApiError;
                setDeleteError(apiError.message);
                return;
            }

            setDeleteError(
                "Failed to delete patient. Please try again."
            );
        }
    };

    if (isLoading) {
        return (
            <section className="tv-content">
                <div>Loading patients...</div>
            </section>
        );
    }

    if (isError) {
        console.error("Failed to load patients:", error);

        return (
            <section className="tv-content">
                <div>Failed to load patients.</div>
            </section>
        );
    }

    return (
        <section className="tv-content">

            {/* PAGE HEADER */}
            {
                isAdmin && (
                    <div className="tv-card tv-page-card">

                        <div className="tv-page-card-left">

                            <div className="tv-page-icon">
                                <FontAwesomeIcon icon={faUserInjured} />
                            </div>

                            <div>
                                <h2>Patient Management</h2>

                                <p>
                                    Manage patient records and access their medical
                                    imaging studies.
                                </p>
                            </div>

                        </div>

                        <button
                            type="button"
                            className="tv-btn tv-btn-primary"
                            onClick={() => {
                                setIsPatientFormOpen(true);
                                setSelectedPatientId(null);
                            }}
                        >
                            <FontAwesomeIcon icon={faUserPlus} />

                            <span>Add Patient</span>
                        </button>

                    </div>
                )
            }



            {/* SEARCH / FILTER */}

            <PatientSearch
                value={search}
                onChange={(value) => {
                    setSearch(value);
                    setPageNumber(1);
                }}
            />


            {/* PATIENT TABLE */}

            <div className="tv-card tv-table-card">

                <div className="tv-table-wrapper">

                    <PatientTable
                        patients={patients}
                        isAdmin = {isAdmin}
                        onEdit={(patientId) => {
                            setSelectedPatientId(patientId);
                            setIsPatientFormOpen(true);
                        }}
                        onDelete={(patient) => {
                            setDeleteError("");
                            setPatientToDelete(patient);
                        }}
                    />

                </div>


                {/* TABLE FOOTER */}

                <div className="tv-table-footer">

                    <div
                        className="tv-results"
                        id="patientResults"
                    >
                        Showing {startItem} to {endItem} of {totalCount} patients
                    </div>

                    <PatientPagination
                        pageNumber={pageNumber}
                        totalPages={totalPages}
                        onPageChange={setPageNumber}
                    />

                </div>

            </div>


            {/* INFO */}

            <div className="tv-info-card">

                <div className="tv-info-icon">

                    <FontAwesomeIcon icon={faCircleInfo} />

                </div>

                <div>

                    <strong>
                        Patient records and DICOM studies
                    </strong>

                    <p>
                        Open a patient to view their information, upload
                        DICOM images and access previous studies.
                    </p>

                </div>

            </div>

            {isPatientFormOpen && (
                <PatientFormModal
                    patientId={selectedPatientId}
                    onClose={() => {
                        setIsPatientFormOpen(false);
                        setSelectedPatientId(null);
                    }}
                />
            )}


            {patientToDelete && (
                <ConfirmDialog
                    title="Delete Patient?"

                    message={
                        <>
                            Are you sure you want to delete{" "}
                            <strong>
                                {patientToDelete.firstName}{" "}
                                {patientToDelete.lastName}
                            </strong>
                            ? This patient record will no longer be available
                            for active patient management.
                        </>
                    }

                    confirmText="Delete"

                    confirmIcon={faUserSlash}

                    onCancel={() => {
                        setPatientToDelete(null);
                    }}

                    onConfirm={() => {
                        handleDeleteUser(patientToDelete.id);
                    }}

                    isLoading={isDeletingPatient}

                    error={deleteError}
                />
            )}
        </section>
    );
}