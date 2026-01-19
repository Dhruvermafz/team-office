// src/services/adminApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/admin", // adjust base URL if needed
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token; // assumes auth slice stores JWT
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Admin", "User"],
  endpoints: (builder) => ({
    // Admin creation
    createAdmin: builder.mutation({
      query: (body) => ({
        url: "/create",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Admin"],
    }),

    // Admin login
    adminLogin: builder.mutation({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body,
      }),
    }),

    // Fetch all users
    viewUsers: builder.query({
      query: () => "/users",
      providesTags: ["User"],
    }),

    // Edit a specific user
    editUser: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/users/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "User", id }],
    }),

    // Delete a specific user
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),

    // Create user with permissions
    createUserWithPermissions: builder.mutation({
      query: (body) => ({
        url: "/create-user",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useCreateAdminMutation,
  useAdminLoginMutation,
  useViewUsersQuery,
  useEditUserMutation,
  useDeleteUserMutation,
  useCreateUserWithPermissionsMutation,
} = adminApi;
