import type { ReactNode } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

interface ConfirmDialogProps {
    title: string;
    message: ReactNode;
    confirmText: string;
    confirmIcon: IconDefinition;
    onCancel: () => void;
    onConfirm: () => void;
    isLoading?: boolean;
    error?: string;
}

export default function ConfirmDialog({
    title,
    message,
    confirmText,
    confirmIcon,
    onCancel,
    onConfirm,
    isLoading = false,
    error,
}: ConfirmDialogProps) {
    return (
        <div
            className="tv-confirm-overlay"
            aria-hidden="false"
        >
            <div
                className="tv-confirm-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirmDialogTitle"
            >

                {/* Icon */}

                <div className="tv-confirm-icon">
                    <FontAwesomeIcon
                        icon={faTriangleExclamation}
                    />
                </div>


                {/* Content */}

                <div className="tv-confirm-content">

                    <h2 id="confirmDialogTitle">
                        {title}
                    </h2>

                    <p>
                        {message}
                    </p>

                    {error && (
                        <div className="tv-modal-error">
                            <FontAwesomeIcon icon={faCircleExclamation} />
                            <span>{error}</span>
                        </div>
                    )}
                </div>


                {/* Actions */}

                <div className="tv-confirm-actions">

                    <button
                        type="button"
                        className="tv-btn tv-btn-outline"
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        Cancel
                    </button>


                    <button
                        type="button"
                        className="tv-btn tv-confirm-danger-btn"
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        <FontAwesomeIcon
                            icon={confirmIcon}
                        />

                        <span>
                            {isLoading
                                ? `${confirmText}...`
                                : confirmText}
                        </span>
                    </button>

                </div>

            </div>
        </div>
    );
}