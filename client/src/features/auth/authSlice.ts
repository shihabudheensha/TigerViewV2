import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CurrentUser } from "./authTypes";

interface AuthState {
    accessToken: string | null;
    expiresOn: string | null;
    isAuthenticated: boolean;
    isInitialized: boolean;
    currentUser: CurrentUser | null;
}

const initialState: AuthState = {
    accessToken: null,
    expiresOn: null,
    isAuthenticated: false,
    isInitialized: false,
    currentUser: null,
};

const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        loginSuccess: (
            state,
            action: PayloadAction<{
                accessToken: string;
                expiresOn: string;
            }>
        ) => {
            state.accessToken = action.payload.accessToken;
            state.expiresOn = action.payload.expiresOn;
            state.isAuthenticated = true;
        },

        logout: (state) => {
            state.accessToken = null;
            state.expiresOn = null;
            state.isAuthenticated = false;
            state.currentUser = null;
        },
        setAuthInitialized: (state) => {
            state.isInitialized = true;
        },
        setCurrentUser: (state, action: PayloadAction<CurrentUser>) => {
            state.currentUser = action.payload;
        },
    },
});

export const {
    loginSuccess,
    logout,
    setAuthInitialized,
    setCurrentUser,
} = authSlice.actions;

export default authSlice.reducer;