import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
    faUserPlus,
    faXmark,
    faCircleExclamation,
    faSpinner,
    faUserPen,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useCreatePatientMutation, useGetBloodGroupsQuery, useGetGendersQuery, useGetPatientByIdQuery, useUpdatePatientMutation } from "../patientsApi";
import { isFetchBaseQueryError, type ApiError } from "../../../utils/apiError";

interface PatientFormModalProps {
    patientId: number | null;
    onClose: () => void;
}

export default function PatientFormModal({
    patientId,
    onClose,
}: PatientFormModalProps) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [genderId, setGenderId] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [mobileNo, setMobileNo] = useState("");
    const [bloodGroupId, setBloodGroupId] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");

    const {
        data: patient,
        isLoading: isPatientLoading,
        isError: isPatientError,
    } = useGetPatientByIdQuery(patientId!, {
        skip: patientId === null,
    });

    useEffect(() => {
        if (patient) {
            setFirstName(patient.firstName);
            setLastName(patient.lastName);
            setGenderId(String(patient.genderId));
            setDateOfBirth(patient.dateOfBirth);
            setMobileNo(patient.mobileNo ?? "");
            setBloodGroupId(
                patient.bloodGroupId !== null
                    ? String(patient.bloodGroupId)
                    : ""
            );
            setAddress(patient.address ?? "");
        }
    }, [patientId, patient]);

    const {
        data: genders,
        isLoading: isGendersLoading,
        isError: isGendersError,
    } = useGetGendersQuery();

    const {
        data: bloodGroups,
        isLoading: isBloodGroupsLoading,
        isError: isBloodGroupsError,
    } = useGetBloodGroupsQuery();

    const [
        createPatient,
        { isLoading: isCreatingPatient }
    ] = useCreatePatientMutation();

    const [
        updatePatient,
        { isLoading: isUpdatingPatient }
    ] = useUpdatePatientMutation();

    const isSubmitting = isCreatingPatient || isUpdatingPatient;

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {

            const body = {
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                genderId: Number(genderId),
                dateOfBirth,
                mobileNo: mobileNo || null,
                bloodGroupId: bloodGroupId
                    ? Number(bloodGroupId)
                    : null,
                address: address.trim(),
            };

            if (patientId === null) {
                await createPatient(body).unwrap();
            } else {
                await updatePatient({
                    id: patientId,
                    body,
                }).unwrap();
            }

            // success
            onClose();

        } catch (error: unknown) {

            console.error(
                patient === null
                    ? "Failed to create patient:"
                    : "Failed to update patient:",
                error
            );

            if (isFetchBaseQueryError(error)) {
                const apiError = error.data as ApiError;

                setError(apiError.message);
                return;
            }
            setError(
                patientId === null
                    ? "Failed to create patient. Please try again."
                    : "Failed to update patient. Please try again."
            );

        }
    };

    const validateForm = () => {
        setError("");

        // First Name
        if (!firstName.trim()) {
            setError("First name is required.");
            return false;
        }

        if (firstName.trim().length < 2) {
            setError("First name must be at least 2 characters.");
            return false;
        }

        if (firstName.trim().length > 50) {
            setError("First name cannot exceed 50 characters.");
            return false;
        }

        // Last Name
        if (!lastName.trim()) {
            setError("Last name is required.");
            return false;
        }

        if (lastName.trim().length > 50) {
            setError("Last name cannot exceed 50 characters.");
            return false;
        }

        // Gender
        if (!genderId || Number(genderId) <= 0) {
            setError("Gender is required.");
            return false;
        }

        // Date of Birth
        if (!dateOfBirth) {
            setError("Date of birth is required.");
            return false;
        }

        const today = new Date()
            .toISOString()
            .split("T")[0];

        if (dateOfBirth > today) {
            setError("Date of birth cannot be in the future.");
            return false;
        }

        // Mobile - optional
        if (mobileNo) {
            if (!isValidPhoneNumber(mobileNo)) {
                setError("Please enter a valid mobile number.");
                return false;
            }

            if (mobileNo.length > 20) {
                setError("Mobile number cannot exceed 20 characters.");
                return false;
            }
        }

        // Blood Group - optional
        if (
            bloodGroupId &&
            Number(bloodGroupId) <= 0
        ) {
            setError("Invalid blood group.");
            return false;
        }

        // Address - optional
        if (
            address.trim() &&
            address.trim().length > 100
        ) {
            setError("Address cannot exceed 100 characters.");
            return false;
        }

        return true;
    };

    return (
        <div
            className="tv-modal-overlay"
            id="addPatientModal"
            aria-hidden="true"
        >
            <div
                className="tv-modal tv-patient-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="addPatientModalTitle"
            >

                {/* Header */}
                <div className="tv-modal-header">

                    <div className="tv-modal-title-wrapper">

                        <div className="tv-modal-icon">
                           <FontAwesomeIcon icon={patientId == null ? faUserPlus : faUserPen} />
                        </div>

                        <div>
                            <h2 id="addPatientModalTitle">
                                {patientId === null ? "Add Patient" : "Edit Patient"}
                            </h2>

                            <p>

                                {patientId === null
                                    ? "Create a new patient record."
                                    : "Update the TigerView patient record."}
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        className="tv-modal-close"
                        aria-label="Close"
                        onClick={onClose}
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </button>

                </div>


                {/* Form */}
                <form
                    id="addPatientForm"
                    onSubmit={handleSubmit}
                >

                    <div className="tv-modal-body">

                        {/* Error */}

                        {error && (
                            <div className="tv-modal-error" id="addPatientError">
                                <FontAwesomeIcon icon={faCircleExclamation} />

                                <span>{error}</span>
                            </div>
                        )}

                        {/* Patient Information */}
                        <div className="tv-form-section">

                            <div className="tv-form-section-title">
                                Patient Information
                            </div>

                            <div className="tv-form-grid">

                                {/* First Name */}
                                <div className="tv-form-group">

                                    <label htmlFor="patientFirstName">
                                        First Name <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        id="patientFirstName"
                                        name="firstName"
                                        placeholder="Enter first name"
                                        maxLength={50}
                                        autoComplete="given-name"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        required
                                    />

                                </div>


                                {/* Last Name */}
                                <div className="tv-form-group">

                                    <label htmlFor="patientLastName">
                                        Last Name <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        id="patientLastName"
                                        name="lastName"
                                        placeholder="Enter last name"
                                        maxLength={50}
                                        autoComplete="family-name"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        required
                                    />

                                </div>


                                {/* Mobile Number */}
                                <div className="tv-form-group">

                                    <label htmlFor="patientMobile">
                                        Mobile Number
                                    </label>

                                    <PhoneInput
                                        id="patientMobile"
                                        international
                                        defaultCountry="IN"
                                        value={mobileNo}
                                        onChange={(value) => setMobileNo(value ?? "")}
                                        placeholder="Enter mobile number"
                                    />

                                </div>


                                {/* Gender */}
                                <div className="tv-form-group">

                                    <label htmlFor="patientGender">
                                        Gender <span>*</span>
                                    </label>

                                    <select
                                        id="patientGender"
                                        name="gender"
                                        required
                                        value={genderId}
                                        onChange={(e) => setGenderId(e.target.value)}
                                        disabled={isGendersLoading}
                                    >
                                        <option value="">
                                            {isGendersLoading
                                                ? "Loading genders..."
                                                : isGendersError
                                                    ? "Unable to load genders"
                                                    : "Select gender"}
                                        </option>

                                        {genders?.map((gender) => (
                                            <option
                                                key={gender.id}
                                                value={gender.id}
                                            >
                                                {gender.name}
                                            </option>
                                        ))}
                                    </select>

                                </div>


                                {/* Date of Birth */}
                                <div className="tv-form-group">

                                    <label htmlFor="patientDateOfBirth">
                                        Date of Birth <span>*</span>
                                    </label>

                                    <input
                                        type="date"
                                        id="patientDateOfBirth"
                                        name="dateOfBirth"
                                        required
                                        value={dateOfBirth}
                                        onChange={(e) => setDateOfBirth(e.target.value)}
                                    />

                                    <div className="tv-field-hint">
                                        Date of birth cannot be in the future.
                                    </div>

                                </div>


                                {/* Blood Group */}
                                <div className="tv-form-group">

                                    <label htmlFor="patientBloodGroup">
                                        Blood Group
                                    </label>

                                    <select
                                        id="patientBloodGroup"
                                        name="bloodGroupId"
                                        value={bloodGroupId}
                                        onChange={(e) => setBloodGroupId(e.target.value)}
                                        disabled={isBloodGroupsLoading}
                                    >
                                        <option value="">
                                            {isBloodGroupsLoading
                                                ? "Loading blood groups..."
                                                : isBloodGroupsError
                                                    ? "Unable to load genders"
                                                    : "Select blood group"}
                                        </option>

                                        {bloodGroups?.map((bloodgroup) => (
                                            <option
                                                key={bloodgroup.id}
                                                value={bloodgroup.id}
                                            >
                                                {bloodgroup.name}
                                            </option>
                                        ))}

                                    </select>

                                </div>


                                {/* Address */}
                                <div className="tv-form-group tv-form-full">

                                    <label htmlFor="patientAddress">
                                        Address
                                    </label>

                                    <textarea
                                        id="patientAddress"
                                        name="address"
                                        className="tv-patient-textarea"
                                        placeholder="Enter patient address"
                                        maxLength={100}
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />

                                    <div className="tv-character-count">

                                        <span id="addressCount">
                                            0
                                        </span>

                                        /100

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Footer */}
                    <div className="tv-modal-footer">

                        <button
                            type="button"
                            className="tv-btn tv-btn-outline"
                            onClick={onClose}
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="tv-btn tv-btn-primary"
                            id="createPatientButton"
                            disabled={isSubmitting}
                        >
                            {
                                isSubmitting ?
                                    (<>
                                        <FontAwesomeIcon icon={faSpinner} spin />
                                        <span>{patientId === null ? "Creating..." : "Updating..."}</span>
                                    </>) :
                                    (<>
                                        <FontAwesomeIcon icon={patientId == null ? faUserPlus : faUserPen} />
                                        <span>{patientId === null ? "Create Patient" : "Update Patient"}</span>
                                    </>)
                            }
                        </button>

                    </div>

                </form>

            </div>
        </div>


    )
}
