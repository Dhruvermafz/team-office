// src/services/contactApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const contactApi = createApi({
  reducerPath: "contactApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/contact", // adjust to your backend base path
  }),
  tagTypes: ["Contact"],
  endpoints: (builder) => ({
    // Add new query (contact form submission)
    addQuery: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Contact"],
    }),

    // Fetch all queries
    getQueries: builder.query({
      query: () => "/queries",
      providesTags: ["Contact"],
    }),

    // Fetch single query by ID
    getQueryById: builder.query({
      query: (id) => `/queries/${id}`,
      providesTags: (result, error, id) => [{ type: "Contact", id }],
    }),

    // Delete query
    deleteQuery: builder.mutation({
      query: (id) => ({
        url: `/queries/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contact"],
    }),
  }),
});

export const {
  useAddQueryMutation,
  useGetQueriesQuery,
  useGetQueryByIdQuery,
  useDeleteQueryMutation,
} = contactApi;
