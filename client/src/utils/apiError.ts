import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export interface ApiError {
    status: number;
    message: string;
}

export const isFetchBaseQueryError = (
    error: unknown
): error is FetchBaseQueryError => {
    return (
        typeof error === "object" &&
        error !== null &&
        "status" in error
    );
};