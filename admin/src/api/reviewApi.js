// src/services/reviewApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const reviewApi = createApi({
  reducerPath: "reviewApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/review", // adjust to your backend
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Review"],
  endpoints: (builder) => ({
    // Add review
    addReview: builder.mutation({
      query: (body) => ({
        url: "/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Review"],
    }),

    // Fetch all reviews
    fetchAllReviews: builder.query({
      query: () => "/",
      providesTags: ["Review"],
    }),

    // Fetch reviews by product slug
    fetchReview: builder.query({
      query: (slug) => `/${slug}`,
      providesTags: (result, error, slug) => [{ type: "Review", id: slug }],
    }),

    // Approve review
    approveReview: builder.mutation({
      query: (reviewId) => ({
        url: `/approve/${reviewId}`,
        method: "PUT",
      }),
      invalidatesTags: (result, error, reviewId) => [
        { type: "Review", id: reviewId },
      ],
    }),

    // Reject review
    rejectReview: builder.mutation({
      query: (reviewId) => ({
        url: `/reject/${reviewId}`,
        method: "PUT",
      }),
      invalidatesTags: (result, error, reviewId) => [
        { type: "Review", id: reviewId },
      ],
    }),

    // Delete review
    deleteReview: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Review"],
    }),
  }),
});

export const {
  useAddReviewMutation,
  useFetchAllReviewsQuery,
  useFetchReviewQuery,
  useApproveReviewMutation,
  useRejectReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
