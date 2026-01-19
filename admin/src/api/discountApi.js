// src/services/discountApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const discountApi = createApi({
  reducerPath: "discountApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/discount", // adjust to match your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Discount"],
  endpoints: (builder) => ({
    // Create discount
    addDiscount: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Discount"],
    }),

    // List all discounts
    getDiscounts: builder.query({
      query: () => "/",
      providesTags: ["Discount"],
    }),

    // Get discount by ID
    getDiscountById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Discount", id }],
    }),

    // Update discount
    updateDiscount: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Discount", id }],
    }),

    // Delete discount
    deleteDiscount: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Discount"],
    }),
  }),
});

export const {
  useAddDiscountMutation,
  useGetDiscountsQuery,
  useGetDiscountByIdQuery,
  useUpdateDiscountMutation,
  useDeleteDiscountMutation,
} = discountApi;
