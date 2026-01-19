// src/services/userApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/user", // adjust to match your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    // Get current user's profile
    getProfile: builder.query({
      query: () => "/me",
      providesTags: ["User"],
    }),

    // Update current user's profile
    updateProfile: builder.mutation({
      query: (data) => ({
        url: "/",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    // Fetch all users
    fetchUsers: builder.query({
      query: () => "/",
      providesTags: ["User"],
    }),

    // Search users (Admin only)
    searchUser: builder.query({
      query: (params) => ({
        url: "/search",
        params,
      }),
      providesTags: ["User"],
    }),

    // Get user by ID (Admin only)
    getUserById: builder.query({
      query: (userId) => `/${userId}`,
      providesTags: (result, error, userId) => [{ type: "User", id: userId }],
    }),

    // Update user by ID (Admin only)
    updateUser: builder.mutation({
      query: ({ userId, ...data }) => ({
        url: `/${userId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { userId }) => [
        { type: "User", id: userId },
      ],
    }),

    // Delete user by ID (Admin only)
    deleteUser: builder.mutation({
      query: (userId) => ({
        url: `/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useFetchUsersQuery,
  useSearchUserQuery,
  useGetUserByIdQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
