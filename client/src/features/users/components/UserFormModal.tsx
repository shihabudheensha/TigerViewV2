import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus,
  faXmark,
  faCircleExclamation,
  faEnvelope,
  faEye,
  faSpinner,
  faUserPen,
} from "@fortawesome/free-solid-svg-icons";
import {
  useCreateUserMutation,
  useGetRolesQuery,
  useGetUserByIdQuery,
  useUpdateUserMutation,
} from "../usersApi";
import { isFetchBaseQueryError } from "../../../utils/apiError";

interface UserFormModalProps {
  userId: number | null;
  onClose: () => void;
}

export default function UserFormModal({ userId, onClose }: UserFormModalProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [roleId, setRoleId] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
  } = useGetUserByIdQuery(userId!, {
    skip: userId === null,
  });

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setEmail(user.email);
      setRoleId(String(user.roleId));
    }
  }, [userId, user]);

  const {
    data: roles,
    isLoading: isRolesLoading,
    isError: isRolesError,
  } = useGetRolesQuery();

  const [createUser, { isLoading: isCreatingUser }] = useCreateUserMutation();

  const [updateUser, { isLoading: isUpdatingUser }] = useUpdateUserMutation();

  const isSubmitting = isCreatingUser || isUpdatingUser;

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    if (firstName.trim().length < 2) {
      setError("First name must be at least 2 characters.");
      return;
    }

    if (firstName.trim().length > 50) {
      setError("First name must not exceed 20 characters.");
      return;
    }

    if (lastName.trim().length < 1) {
      setError("Last name is required.");
      return;
    }
    if (lastName.trim().length > 50) {
      setError("Last name must not exceed 20 characters.");
      return;
    }

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (email.trim().length > 100) {
      setError("Email must not exceed 100 characters.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (userId == null) {
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    if (!roleId) {
      setError("Please select a role.");
      return;
    }

    try {
      if (userId === null) {
        await createUser({
          roleId: Number(roleId),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          password,
        }).unwrap();
      } else {
        await updateUser({
          id: userId,
          body: {
            roleId: Number(roleId),
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
          },
        }).unwrap();
      }
      onClose();
    } catch (error: unknown) {
      console.error(
        userId === null ? "Failed to create user:" : "Failed to update user:",
        error,
      );

      if (isFetchBaseQueryError(error)) {
        if (error.status === 409) {
          setError("Email already exists.");
          return;
        }

        if (error.status === 404) {
          setError("Selected role was not found.");
          return;
        }
      }

      setError(
        userId === null
          ? "Failed to create user. Please try again."
          : "Failed to update user. Please try again.",
      );
    }
  };

  return (
    <div className="tv-modal-overlay" aria-hidden="false">
      <div
        className="tv-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="addUserModalTitle"
      >
        {/* Modal Header */}

        <div className="tv-modal-header">
          <div className="tv-modal-title-wrapper">
            <div className="tv-modal-icon">
              <FontAwesomeIcon icon={userId == null ? faUserPlus : faUserPen} />
            </div>

            <div>
              <h2 id="addUserModalTitle">
                {userId === null ? "Add User" : "Edit User"}
              </h2>

              <p>
                {userId === null
                  ? "Create a new TigerView user account."
                  : "Update the TigerView user account."}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="tv-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>
          <div className="tv-modal-body">
            {/* Error */}

            {error && (
              <div className="tv-modal-error">
                <FontAwesomeIcon icon={faCircleExclamation} />

                <span>{error}</span>
              </div>
            )}

            {/* Personal Information */}

            <div className="tv-form-section">
              <div className="tv-form-section-title">Personal Information</div>

              <div className="tv-form-grid">
                {/* First Name */}

                <div className="tv-form-group">
                  <label htmlFor="firstName">
                    First Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="firstName"
                    placeholder="Enter first name"
                    maxLength={50}
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    required
                  />
                </div>

                {/* Last Name */}

                <div className="tv-form-group">
                  <label htmlFor="lastName">
                    Last Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="lastName"
                    placeholder="Enter last name"
                    maxLength={50}
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    required
                  />
                </div>

                {/* Email */}

                <div className="tv-form-group tv-form-full">
                  <label htmlFor="email">
                    Email Address <span>*</span>
                  </label>

                  <div className="tv-input-with-icon">
                    <FontAwesomeIcon icon={faEnvelope} />

                    <input
                      type="email"
                      id="email"
                      placeholder="Enter email address"
                      autoComplete="email"
                      maxLength={100}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Account Information */}

            <div className="tv-form-section">
              <div className="tv-form-section-title">Account Information</div>

              <div className="tv-form-grid">
                {userId === null && (
                  <>
                    {/* Password */}
                    <div className="tv-form-group">
                      <label htmlFor="userPassword">
                        Password <span>*</span>
                      </label>

                      <div className="tv-password-input">
                        <input
                          type={showPassword ? "text" : "password"}
                          id="userPassword"
                          placeholder="Enter password"
                          autoComplete="new-password"
                          minLength={8}
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          required
                        />

                        <button
                          type="button"
                          aria-label="Show password"
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          <FontAwesomeIcon icon={faEye} />
                        </button>
                      </div>

                      <div className="tv-field-hint">Minimum 8 characters.</div>
                    </div>

                    {/* Confirm Password */}

                    <div className="tv-form-group">
                      <label htmlFor="confirmPassword">
                        Confirm Password <span>*</span>
                      </label>

                      <div className="tv-password-input">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          id="confirmPassword"
                          placeholder="Confirm password"
                          autoComplete="new-password"
                          minLength={8}
                          value={confirmPassword}
                          onChange={(event) =>
                            setConfirmPassword(event.target.value)
                          }
                          required
                        />

                        <button
                          type="button"
                          aria-label="Show password"
                          onClick={() =>
                            setShowConfirmPassword((prev) => !prev)
                          }
                        >
                          <FontAwesomeIcon icon={faEye} />
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* Role */}

                <div className="tv-form-group">
                  <label htmlFor="userRole">
                    Role <span>*</span>
                  </label>

                  <select
                    id="userRole"
                    value={roleId}
                    onChange={(event) => setRoleId(event.target.value)}
                    disabled={isRolesLoading}
                    required
                  >
                    <option value="">
                      {isRolesLoading
                        ? "Loading roles..."
                        : isRolesError
                          ? "Unable to load roles"
                          : "Select role"}
                    </option>

                    {roles?.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}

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
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} spin />
                  <span>{userId === null ? "Creating..." : "Updating..."}</span>
                </>
              ) : (
                <>
                  <FontAwesomeIcon
                    icon={userId == null ? faUserPlus : faUserPen}
                  />
                  <span>{userId === null ? "Create User" : "Update User"}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
