import { api } from "../../services/api";
import type {
    CreateUserRequest,
    GetUsersParams,
    GetUsersResponse,
    Role,
    UpdateUserRequest,
    User
} from "./types";

export const usersApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getUsers: builder.query<GetUsersResponse, GetUsersParams>({
            query: (params) => ({
                url: "/users",
                method: "GET",
                params,
            }),
            providesTags: (result) =>
                result
                    ? [
                        { type: "Users", id: "LIST" },
                        ...result.items.map((user) => ({
                            type: "Users" as const,
                            id: user.id,
                        })),
                    ]
                    : [{ type: "Users", id: "LIST" }],
        }),
        getRoles: builder.query<Role[], void>({
            query: () => ({
                url: "/users/roles",
                method: "GET",
            }),
        }),
        createUser: builder.mutation<User, CreateUserRequest>({
            query: (body) => ({
                url: "/users",
                method: "POST",
                body,
            }),
            invalidatesTags: [{ type: "Users", id: "LIST" }],
        }),
        getUserById: builder.query<User, number>({
            query: (id) => ({
                url: `/users/${id}`,
                method: "GET",
            }),
            providesTags: (_result, _error, id) => [
                { type: "Users", id },
            ],
        }),
        updateUser: builder.mutation<User, {
            id: number;
            body: UpdateUserRequest;
        }>({
            query: ({ id, body }) => ({
                url: `/users/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: (_result, _error, { id }) => [
                { type: "Users", id },
                { type: "Users", id: "LIST" },
            ],
        }),
        deleteUser: builder.mutation<void, number>({
            query: (id) => ({
                url: `/users/${id}`,
                method: "DELETE",
            }),

            invalidatesTags: (_result, _error, id) => [
                { type: "Users", id },
                { type: "Users", id: "LIST" },
            ],
        }),
    }),
});

export const {
    useGetUsersQuery,
    useGetRolesQuery,
    useGetUserByIdQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useDeleteUserMutation,
} = usersApi;