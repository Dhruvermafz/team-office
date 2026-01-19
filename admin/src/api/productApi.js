// src/services/productApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/product", // adjust to match your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    // Fetch product by slug
    fetchProductSlug: builder.query({
      query: (slug) => `/item/${slug}`,
      providesTags: (result, error, slug) => [{ type: "Product", id: slug }],
    }),

    // Fetch products by name
    fetchProductName: builder.query({
      query: (name) => `/list/search/${name}`,
      providesTags: ["Product"],
    }),

    // Fetch store products
    fetchStoreProducts: builder.query({
      query: () => "/list",
      providesTags: ["Product"],
    }),

    // Fetch select list (auth required)
    listSelect: builder.query({
      query: () => "/list/select",
      providesTags: ["Product"],
    }),

    // Get product count
    getProductCount: builder.query({
      query: () => "/count",
    }),

    // Search products
    searchProducts: builder.query({
      query: (name) => `/search/${name}`,
      providesTags: ["Product"],
    }),

    // Add product (multipart/form-data)
    addProduct: builder.mutation({
      query: (formData) => ({
        url: "/add",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Product"],
    }),

    // Filter active products
    filterByActive: builder.query({
      query: () => "/filter/isActive",
      providesTags: ["Product"],
    }),

    // Filter by category slug
    filterProductsByCategory: builder.query({
      query: (slug) => `/filter/${slug}`,
      providesTags: ["Product"],
    }),

    // Fetch all products
    fetchAllProducts: builder.query({
      query: () => "/",
      providesTags: ["Product"],
    }),

    // Fetch product by ID
    fetchProductById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    // Update product (multipart/form-data)
    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Product", id }],
    }),

    // Update product active status
    updateProductActive: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}/active`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Product", id }],
    }),

    // Delete product
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useFetchProductSlugQuery,
  useFetchProductNameQuery,
  useFetchStoreProductsQuery,
  useListSelectQuery,
  useGetProductCountQuery,
  useSearchProductsQuery,
  useAddProductMutation,
  useFilterByActiveQuery,
  useFilterProductsByCategoryQuery,
  useFetchAllProductsQuery,
  useFetchProductByIdQuery,
  useUpdateProductMutation,
  useUpdateProductActiveMutation,
  useDeleteProductMutation,
} = productApi;
