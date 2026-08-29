import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCloudArrowUp,
    faXmark,
    faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

export default function DicomValidationSummary() {
    return (

        <section className="dicom-upload-card dicom-validation-card">


            <div className="dicom-section-header">

                <div className="dicom-step-title">

                    <span className="dicom-step-number">
                        4
                    </span>

                    <h2>
                        Validation Summary
                    </h2>

                </div>

            </div>


            {/* Validation Stats */}

            <div className="dicom-validation-stats">


                <div className="dicom-validation-stat valid">

                    <strong>
                        6
                    </strong>

                    <span>
                        Valid Files
                    </span>

                </div>


                <div className="dicom-validation-stat invalid">

                    <strong>
                        1
                    </strong>

                    <span>
                        Invalid Files
                    </span>

                </div>


                <div className="dicom-validation-stat duplicate">

                    <strong>
                        0
                    </strong>

                    <span>
                        Duplicates
                    </span>

                </div>

            </div>


            {/* Validation Error */}

            <div className="dicom-validation-error">

                <div className="dicom-validation-error-title">

                    <FontAwesomeIcon
                        icon={faTriangleExclamation}
                    />

                    1 file has validation errors

                </div>


                <div className="dicom-validation-error-item">

                    <span>
                        • &nbsp; IMG_0005.dcm
                    </span>

                    <strong>
                        Not a DICOM file
                    </strong>

                </div>

            </div>


            {/* Upload Actions */}

            <div className="dicom-upload-actions">

                <button
                    type="button"
                    className="dicom-cancel-button"
                >

                    <FontAwesomeIcon
                        icon={faXmark}
                    />

                    Cancel Upload

                </button>


                <button
                    type="button"
                    className="dicom-upload-valid-button"
                >

                    <FontAwesomeIcon
                        icon={faCloudArrowUp}
                    />

                    Upload Valid Files (6)

                </button>

            </div>

        </section>
    )
}
