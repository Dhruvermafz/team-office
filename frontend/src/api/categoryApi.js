// src/services/categoryApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const categoryApi = createApi({
  reducerPath: "categoryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/category", // adjust to match backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Category"],
  endpoints: (builder) => ({
    // Add category (Admin only)
    addCategory: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Category"],
    }),

    // Fetch categories for store (public)
    fetchStoreCategories: builder.query({
      query: () => "/list",
      providesTags: ["Category"],
    }),

    // Fetch all categories (public)
    fetchCategories: builder.query({
      query: () => "/",
      providesTags: ["Category"],
    }),

    // Fetch single category by ID
    fetchCategoryById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Category", id }],
    }),

    // Update category (Admin only)
    updateCategory: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Category", id }],
    }),

    // Update category active status (Admin only)
    updateCategoryActive: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}/active`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Category", id }],
    }),

    // Delete category (Admin only)
    deleteCategory: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"],
    }),
  }),
});

export const {
  useAddCategoryMutation,
  useFetchStoreCategoriesQuery,
  useFetchCategoriesQuery,
  useFetchCategoryByIdQuery,
  useUpdateCategoryMutation,
  useUpdateCategoryActiveMutation,
  useDeleteCategoryMutation,
} = categoryApi;
