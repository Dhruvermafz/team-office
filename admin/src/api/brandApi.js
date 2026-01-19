// src/services/brandApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const brandApi = createApi({
  reducerPath: "brandApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/brand", // adjust base URL to match backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Brand"],
  endpoints: (builder) => ({
    // Add new brand (Admin only)
    addBrand: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Brand"],
    }),

    // Public - fetch store brands
    fetchStoreBrands: builder.query({
      query: () => "/list",
      providesTags: ["Brand"],
    }),

    // Admin/Merchant - fetch brands
    fetchBrands: builder.query({
      query: () => "/",
      providesTags: ["Brand"],
    }),

    // Get a single brand
    fetchBrand: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Brand", id }],
    }),

    // For select dropdowns
    listBrands: builder.query({
      query: () => "/list/select",
      providesTags: ["Brand"],
    }),

    // Update brand (Admin/Merchant)
    updateBrand: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Brand", id }],
    }),

    // Update brand active status (Admin/Merchant)
    updateBrandAdmin: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}/active`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Brand", id }],
    }),

    // Delete brand (Admin only)
    deleteBrand: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Brand"],
    }),

    // Deactivate merchant for a brand
    deactivateMerchant: builder.mutation({
      query: (brandId) => ({
        url: `/deactivate-merchant/${brandId}`,
        method: "POST",
      }),
      invalidatesTags: ["Brand"],
    }),
  }),
});

export const {
  useAddBrandMutation,
  useFetchStoreBrandsQuery,
  useFetchBrandsQuery,
  useFetchBrandQuery,
  useListBrandsQuery,
  useUpdateBrandMutation,
  useUpdateBrandAdminMutation,
  useDeleteBrandMutation,
  useDeactivateMerchantMutation,
} = brandApi;
