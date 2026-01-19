// src/services/roleApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const roleApi = createApi({
  reducerPath: "roleApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/role", // adjust to match your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Role"],
  endpoints: (builder) => ({
    // Assign role
    assignRole: builder.mutation({
      query: (body) => ({
        url: "/assign",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Role"],
    }),

    // Get all roles
    getRoles: builder.query({
      query: () => "/",
      providesTags: ["Role"],
    }),

    // Delete a role
    deleteRole: builder.mutation({
      query: (roleId) => ({
        url: `/${roleId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Role"],
    }),

    // Get users by role name
    getUsersByRole: builder.query({
      query: (roleName) => `/${roleName}/users`,
      providesTags: (result, error, roleName) => [
        { type: "Role", id: roleName },
      ],
    }),
  }),
});

export const {
  useAssignRoleMutation,
  useGetRolesQuery,
  useDeleteRoleMutation,
  useGetUsersByRoleQuery,
} = roleApi;
