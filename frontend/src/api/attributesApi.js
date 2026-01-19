// src/services/attributesApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const attributesApi = createApi({
  reducerPath: "attributesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/attributes", // adjust base URL
  }),
  tagTypes: ["Attribute", "AttributeValue"],
  endpoints: (builder) => ({
    // ----- Attribute CRUD -----
    createAttribute: builder.mutation({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Attribute"],
    }),
    getAttributes: builder.query({
      query: () => "/",
      providesTags: ["Attribute"],
    }),
    updateAttribute: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Attribute", id }],
    }),
    deleteAttribute: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Attribute"],
    }),

    // ----- Attribute Values CRUD -----
    createAttributeValue: builder.mutation({
      query: (body) => ({
        url: "/values",
        method: "POST",
        body,
      }),
      invalidatesTags: ["AttributeValue"],
    }),
    getAttributeValuesByEntity: builder.query({
      query: ({ entityType, entityId }) => `/values/${entityType}/${entityId}`,
      providesTags: ["AttributeValue"],
    }),
    updateAttributeValue: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/values/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "AttributeValue", id },
      ],
    }),
    deleteAttributeValue: builder.mutation({
      query: (id) => ({
        url: `/values/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AttributeValue"],
    }),
  }),
});

export const {
  useCreateAttributeMutation,
  useGetAttributesQuery,
  useUpdateAttributeMutation,
  useDeleteAttributeMutation,
  useCreateAttributeValueMutation,
  useGetAttributeValuesByEntityQuery,
  useUpdateAttributeValueMutation,
  useDeleteAttributeValueMutation,
} = attributesApi;
