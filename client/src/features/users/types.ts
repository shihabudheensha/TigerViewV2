export interface User {
    id: number;
    firstName: string;
    lastName: string;
    roleId: number;
    roleName: string;
    email: string;
     lastLogin: string | null;
}

export interface Role {
    id: number;
    name: string;
}

export interface GetUsersParams {
    pageNumber: number;
    pageSize: number;
    search?: string;
}

export interface GetUsersResponse {
    totalCount: number;
    pageNumber: number;
    pageSize: number;
    items: User[];
}

export interface CreateUserRequest {
    roleId: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export interface UpdateUserRequest {
    roleId: number;
    firstName: string;
    lastName: string;
    email: string;
}