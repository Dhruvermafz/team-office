// src/services/subcategoryApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const subcategoryApi = createApi({
  reducerPath: "subcategoryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/subcategory", // adjust to match your backend
  }),
  tagTypes: ["Subcategory"],
  endpoints: (builder) => ({
    // Create subcategory
    createSubcategory: builder.mutation({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Subcategory"],
    }),

    // Get all subcategories
    getSubcategories: builder.query({
      query: () => "/",
      providesTags: ["Subcategory"],
    }),

    // Get subcategory by ID
    getSubcategoryById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Subcategory", id }],
    }),

    // Update subcategory
    updateSubcategory: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Subcategory", id }],
    }),

    // Delete subcategory
    deleteSubcategory: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Subcategory"],
    }),
  }),
});

export const {
  useCreateSubcategoryMutation,
  useGetSubcategoriesQuery,
  useGetSubcategoryByIdQuery,
  useUpdateSubcategoryMutation,
  useDeleteSubcategoryMutation,
} = subcategoryApi;
