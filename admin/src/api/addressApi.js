// src/services/addressApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const addressApi = createApi({
  reducerPath: "addressApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/address", // change to your backend base URL
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token; // assumes you store JWT in auth slice
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Address"],
  endpoints: (builder) => ({
    addAddress: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Address"],
    }),
    fetchAllAddress: builder.query({
      query: () => "/",
      providesTags: ["Address"],
    }),
    fetchAddressById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Address", id }],
    }),
    updateAddress: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Address", id }],
    }),
    deleteAddress: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Address"],
    }),
  }),
});

export const {
  useAddAddressMutation,
  useFetchAllAddressQuery,
  useFetchAddressByIdQuery,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
} = addressApi;
