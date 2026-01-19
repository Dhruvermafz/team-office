// src/services/authApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/auth", // adjust to your backend URL
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    // User login
    login: builder.mutation({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body,
      }),
    }),

    // User register
    register: builder.mutation({
      query: (body) => ({
        url: "/register",
        method: "POST",
        body,
      }),
    }),

    // Forgot password
    forgotPassword: builder.mutation({
      query: (body) => ({
        url: "/forgot",
        method: "POST",
        body,
      }),
    }),

    // Reset password using token
    resetToken: builder.mutation({
      query: ({ token, ...data }) => ({
        url: `/reset/${token}`,
        method: "POST",
        body: data,
      }),
    }),

    // Authenticated reset password
    reset: builder.mutation({
      query: (body) => ({
        url: "/reset",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useResetTokenMutation,
  useResetMutation,
} = authApi;
