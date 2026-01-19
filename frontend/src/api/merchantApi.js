// src/services/merchantApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const merchantApi = createApi({
  reducerPath: "merchantApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/merchant", // adjust to match your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Merchant"],
  endpoints: (builder) => ({
    // Add merchant (public)
    addMerchant: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Merchant"],
    }),

    // Search merchants (Admin only)
    searchMerchants: builder.query({
      query: (params) => ({
        url: "/search",
        params,
      }),
      providesTags: ["Merchant"],
    }),

    // Fetch all merchants (Admin only)
    fetchAllMerchants: builder.query({
      query: () => "/",
      providesTags: ["Merchant"],
    }),

    // Disable merchant (active toggle)
    disableMerchant: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}/active`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Merchant", id }],
    }),

    // Approve merchant
    approveMerchant: builder.mutation({
      query: (id) => ({
        url: `/approve/${id}`,
        method: "PUT",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Merchant", id }],
    }),

    // Reject merchant
    rejectMerchant: builder.mutation({
      query: (id) => ({
        url: `/reject/${id}`,
        method: "PUT",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Merchant", id }],
    }),

    // Signup with token
    signupMerchantToken: builder.mutation({
      query: ({ token, ...data }) => ({
        url: `/signup/${token}`,
        method: "POST",
        body: data,
      }),
    }),

    // Delete merchant (Admin only)
    deleteMerchant: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Merchant"],
    }),
  }),
});

export const {
  useAddMerchantMutation,
  useSearchMerchantsQuery,
  useFetchAllMerchantsQuery,
  useDisableMerchantMutation,
  useApproveMerchantMutation,
  useRejectMerchantMutation,
  useSignupMerchantTokenMutation,
  useDeleteMerchantMutation,
} = merchantApi;
