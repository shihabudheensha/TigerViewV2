import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import type { RootState } from "../store/store";
import { loginSuccess, logout } from "../features/auth/authSlice";
import { API_BASE_URL } from "../constants/api";

const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,

  credentials: "include",

  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;

    const token = state.auth.accessToken;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // First request
  let result = await baseQuery(args, api, extraOptions);

  // Check whether this is an Auth request
  const isAuthEndpoint =
    typeof args === "string"
      ? args.includes("/Auth/")
      : args.url.includes("/Auth/");

  // Access token expired
  if (result.error?.status === 401 && !isAuthEndpoint) {
    // Request a new access token
    const refreshResult = await baseQuery(
      {
        url: "/Auth/refresh",
        method: "POST",
      },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      const response = refreshResult.data as {
        accessToken: string;
        expiresOn: string;
      };

      // Update Redux with new token
      api.dispatch(
        loginSuccess({
          accessToken: response.accessToken,
          expiresOn: response.expiresOn,
        }),
      );

      // Retry original request
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Refresh failed
      api.dispatch(logout());
    }
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Users", "Patients", "PatientDicomUploads", "PatientDicomSummary"],
  endpoints: () => ({}),
});
