// src/services/cartApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:6000/api/cart", // adjust base URL to your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Cart", "Order"],
  endpoints: (builder) => ({
    // Add to cart
    addToCart: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),

    // Delete whole cart
    deleteCart: builder.mutation({
      query: (cartId) => ({
        url: `/${cartId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),

    // Delete specific item from cart
    deleteItemFromCart: builder.mutation({
      query: ({ cartId, productId }) => ({
        url: `/${cartId}/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),

    // Get all cart items
    getCartItems: builder.query({
      query: () => "/",
      providesTags: ["Cart"],
    }),

    // Add an order from cart
    addOrder: builder.mutation({
      query: (body) => ({
        url: "/order",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order", "Cart"],
    }),
  }),
});

export const {
  useAddToCartMutation,
  useDeleteCartMutation,
  useDeleteItemFromCartMutation,
  useGetCartItemsQuery,
  useAddOrderMutation,
} = cartApi;
