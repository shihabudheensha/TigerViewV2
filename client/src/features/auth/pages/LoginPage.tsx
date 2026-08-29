import React from 'react'
import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faShieldHalved,
    faImage,
    faUsers,
    faUser,
    faLock,
    faEye,
    faCircleExclamation,
    faArrowRight,
    faHeadset,
    faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { useLazyGetMeQuery, useLoginMutation } from '../authApi';
import { useAppDispatch } from '../../../store/hooks';
import { loginSuccess, setCurrentUser } from '../authSlice';

export default function LoginPage() {

    const [login, { isLoading }] = useLoginMutation();
    const [getMe] = useLazyGetMeQuery();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const dispatch = useAppDispatch();


    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        setErrorMessage("");

        try {

            const response = await login({
                email: email.trim(),
                password,
            }).unwrap();

            dispatch(
                loginSuccess({
                    accessToken: response.accessToken,
                    expiresOn: response.expiresOn,
                })
            );

            const currentUser = await getMe().unwrap();

            dispatch(setCurrentUser(currentUser));

        } catch (error) {
            console.error("Login failed:", error);
            setErrorMessage("Invalid email or password.");
        }
    };

    return (
        <div className="login-page">

            <section className="login-info-panel">


                <div className="login-info-overlay"></div>


                <div className="login-info-content">


                    <div className="login-brand">

                        <div className="login-brand-logo">

                            <FontAwesomeIcon icon={faShieldHalved} />

                        </div>


                        <div>

                            <div className="login-brand-name">
                                TigerView
                            </div>

                            <div className="login-brand-subtitle">
                                PACS Management
                            </div>

                        </div>

                    </div>

                    <div className="login-intro">

                        <div className="login-small-label">
                            MEDICAL IMAGING PLATFORM
                        </div>


                        <h1>
                            Advanced Imaging.
                            <br />
                            <span>Better Care.</span>
                        </h1>


                        <div className="login-title-line"></div>


                        <p>
                            TigerView PACS Management System helps
                            healthcare teams securely manage,
                            store and access DICOM images.
                        </p>

                    </div>


                    <div className="login-features">



                        <div className="login-feature">

                            <div className="feature-icon">

                                <FontAwesomeIcon icon={faShieldHalved} />

                            </div>


                            <div>

                                <h3>
                                    Secure & Reliable
                                </h3>

                                <p>
                                    Enterprise-grade security
                                    for your critical data.
                                </p>

                            </div>

                        </div>


                        <div className="login-feature">

                            <div className="feature-icon">

                                <FontAwesomeIcon icon={faImage} />

                            </div>


                            <div>

                                <h3>
                                    Fast Access
                                </h3>

                                <p>
                                    Quick and seamless access
                                    to patient images.
                                </p>

                            </div>

                        </div>


                        <div className="login-feature">

                            <div className="feature-icon">

                                <FontAwesomeIcon icon={faUsers} />

                            </div>


                            <div>

                                <h3>
                                    Role Based Access
                                </h3>

                                <p>
                                    Manage permissions based
                                    on user roles.
                                </p>

                            </div>

                        </div>


                    </div>


                    <div className="login-security">

                        <FontAwesomeIcon icon={faLock} />

                        <span>
                            Your data is protected with
                            industry-standard security protocols.
                        </span>

                    </div>


                </div>

            </section>


            <section className="login-form-panel">


                <div className="login-form-container">


                    <div className="login-card">


                        <div className="mobile-brand">

                            <div className="mobile-brand-logo">


                                <FontAwesomeIcon icon={faShieldHalved} />


                            </div>


                            <div>

                                <div className="mobile-brand-name">
                                    TigerView
                                </div>

                                <div className="mobile-brand-subtitle">
                                    PACS Management
                                </div>

                            </div>

                        </div>


                        <div className="login-heading">

                            <h2>
                                Welcome Back
                            </h2>

                            <p>
                                Sign in to your TigerView account
                            </p>

                        </div>



                        <form
                            id="loginForm"
                            onSubmit={handleSubmit}

                        >


                            <div className="form-group">

                                <label htmlFor="username">

                                    Username or Email

                                </label>


                                <div className="input-wrapper">

                                    <FontAwesomeIcon icon={faUser} />


                                    <input
                                        type="text"
                                        id="username"
                                        name="username"
                                        placeholder="Enter username or email"
                                        autoComplete="username"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />

                                </div>

                            </div>




                            <div className="form-group">

                                <label htmlFor="password">

                                    Password

                                </label>


                                <div className="input-wrapper">

                                    <FontAwesomeIcon icon={faLock} />


                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />


                                    <button
                                        type="button"
                                        className="password-toggle"
                                        aria-label="Show password"
                                    >

                                        <FontAwesomeIcon icon={faEye} />

                                    </button>

                                </div>

                            </div>


                            <div className="login-options">


                                <label className="remember-me">

                                    <input
                                        type="checkbox"
                                        id="rememberMe"
                                    />

                                    <span className="custom-checkbox"></span>

                                    <span>
                                        Remember me
                                    </span>

                                </label>


                                <a
                                    href="#"
                                    className="forgot-password"

                                >
                                    Forgot Password?
                                </a>


                            </div>




                            {errorMessage && (
                                <div className="login-error">
                                    <FontAwesomeIcon icon={faCircleExclamation} />

                                    <span>{errorMessage}</span>
                                </div>
                            )}


                            <button
                                type="submit"
                                className="login-button"
                                id="loginButton"
                                disabled={isLoading}
                            >
                                {
                                    isLoading ? (
                                        <>
                                            <span>Signing In...</span>
                                            <FontAwesomeIcon icon={faSpinner} spin />
                                        </>
                                    ) : (
                                        <>
                                            <span>Sign In</span>
                                            <FontAwesomeIcon icon={faArrowRight} />
                                        </>
                                    )
                                }
                            </button>




                        </form>


                    </div>



                    <div className="login-support">

                        <span>
                            Need help?
                        </span>


                        <a href="#">

                            <FontAwesomeIcon icon={faHeadset} />

                            Contact Support

                        </a>

                    </div>



                    <div className="login-copyright">

                        © 2026 TigerView PACS Management System.
                        <div className="mobile-break">
                            All rights reserved.

                        </div>


                    </div>

                </div>
            </section>

        </div>

    )
}
