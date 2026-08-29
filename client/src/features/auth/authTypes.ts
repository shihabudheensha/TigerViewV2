export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    expiresOn: string;
}

export interface RefreshResponse {
    accessToken: string;
    expiresOn: string;
}

export interface CurrentUser {
    id: number;
    firstName: string;
    lastName: string;
    roleId: number;
    roleName: string;
    email: string;
    lastLogin: string | null;
}
