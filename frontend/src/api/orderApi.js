// src/services/orderApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/order", // adjust this to your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Order"],
  endpoints: (builder) => ({
    // Add new order
    addOrder: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order"],
    }),

    // Search orders
    searchOrders: builder.query({
      query: (params) => ({
        url: "/search",
        params,
      }),
      providesTags: ["Order"],
    }),

    // Fetch all orders (admin/staff)
    fetchOrders: builder.query({
      query: () => "/",
      providesTags: ["Order"],
    }),

    // Fetch my orders
    fetchMyOrders: builder.query({
      query: () => "/me",
      providesTags: ["Order"],
    }),

    // Fetch order by ID
    fetchOrderById: builder.query({
      query: (orderId) => `/${orderId}`,
      providesTags: (result, error, orderId) => [
        { type: "Order", id: orderId },
      ],
    }),

    // Cancel order
    deleteOrder: builder.mutation({
      query: (orderId) => ({
        url: `/cancel/${orderId}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, orderId) => [
        { type: "Order", id: orderId },
      ],
    }),

    // Update order item status
    updateOrderStatus: builder.mutation({
      query: ({ itemId, ...data }) => ({
        url: `/status/item/${itemId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { itemId }) => [
        { type: "Order", id: itemId },
      ],
    }),
  }),
});

export const {
  useAddOrderMutation,
  useSearchOrdersQuery,
  useFetchOrdersQuery,
  useFetchMyOrdersQuery,
  useFetchOrderByIdQuery,
  useDeleteOrderMutation,
  useUpdateOrderStatusMutation,
} = orderApi;
