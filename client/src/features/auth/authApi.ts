import { api } from "../../services/api";
import type { 
    CurrentUser, 
    LoginRequest, 
    LoginResponse, 
    RefreshResponse 
} from "./authTypes";

export const authApi = api.injectEndpoints({
    endpoints: (builder) => ({

        login: builder.mutation<LoginResponse, LoginRequest>({
            query: (credentials) => ({
                url: "/Auth/login",
                method: "POST",
                body: credentials,
            }),
        }),

        refresh: builder.mutation<RefreshResponse, void>({
            query: () => ({
                url: "/Auth/refresh",
                method: "POST",
            }),
        }),
        logout: builder.mutation<void, void>({
            query: () => ({
                url: "/Auth/logout",
                method: "POST",
            }),
        }),
        getMe: builder.query<CurrentUser, void>({
            query: () => ({
                url: "/auth/me",
                method: "GET",
            }),
        }),

    }),
});

export const {
    useLoginMutation,
    useRefreshMutation,
    useLogoutMutation,
    useGetMeQuery,
    useLazyGetMeQuery
} = authApi;