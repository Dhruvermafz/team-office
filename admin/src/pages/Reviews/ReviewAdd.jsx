import React, { useState } from "react";
import { useAddReviewMutation } from "../../api/reviewApi";
import { useFetchStoreProductsQuery } from "../../api/productApi"; // For product selection
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ReviewAdd = () => {
  const [reviewTitle, setReviewTitle] = useState("");
  const [rating, setRating] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");
  const [productId, setProductId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [addReview, { isLoading: isSubmitting }] = useAddReviewMutation();
  const { data: productsData, isLoading: isProductsLoading } =
    useFetchStoreProductsQuery(); // Fetch products for dropdown
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate fields
    if (!reviewTitle || !rating || !reviewMessage || !productId) {
      setError("All fields are required.");
      return;
    }

    if (
      isNaN(parseInt(rating, 10)) ||
      parseInt(rating, 10) < 1 ||
      parseInt(rating, 10) > 5
    ) {
      setError("Rating must be a number between 1 and 5.");
      return;
    }

    try {
      await addReview({
        title: reviewTitle,
        rating: parseInt(rating, 10),
        comment: reviewMessage,
        productId,
      }).unwrap();

      toast.success("Review added successfully!");
      setReviewTitle("");
      setRating("");
      setReviewMessage("");
      setProductId("");
      navigate("/reviews"); // Navigate to reviews list
    } catch (err) {
      console.error("Error adding review:", err);
      setError(err.data?.message || "Failed to add review");
    }
  };

  const handleReset = () => {
    setReviewTitle("");
    setRating("");
    setReviewMessage("");
    setProductId("");
    setError("");
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-xl-9 col-lg-8">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Add Review</h4>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="row">
                  {/* Product Selection */}
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="product-id" className="form-label">
                        Product
                      </label>
                      <select
                        id="product-id"
                        className="form-control"
                        value={productId}
                        onChange={(e) => setProductId(e.target.value)}
                        disabled={isProductsLoading}
                        required
                      >
                        <option value="">Select Product</option>
                        {productsData?.products?.map((product) => (
                          <option key={product.id} value={product.id}>
                            {product.name}
                          </option>
                        ))}
                      </select>
                      {isProductsLoading && <p>Loading products...</p>}
                    </div>
                  </div>

                  {/* Review Title */}
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="review-title" className="form-label">
                        Review Title
                      </label>
                      <input
                        type="text"
                        id="review-title"
                        className="form-control"
                        placeholder="Enter Review Title"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="rating" className="form-label">
                        Rating (1-5)
                      </label>
                      <select
                        id="rating"
                        className="form-control"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        required
                      >
                        <option value="">Select Rating</option>
                        <option value="1">1 - Poor</option>
                        <option value="2">2 - Fair</option>
                        <option value="3">3 - Good</option>
                        <option value="4">4 - Very Good</option>
                        <option value="5">5 - Excellent</option>
                      </select>
                    </div>
                  </div>

                  {/* Review Message */}
                  <div className="col-12">
                    <div className="mb-3">
                      <label htmlFor="review-message" className="form-label">
                        Review Message
                      </label>
                      <textarea
                        id="review-message"
                        className="form-control"
                        placeholder="Write your review here"
                        rows="4"
                        value={reviewMessage}
                        onChange={(e) => setReviewMessage(e.target.value)}
                        required
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Submit and Reset Buttons */}
                <div className="p-3 bg-light rounded">
                  <div className="row justify-content-end g-2">
                    <div className="col-lg-3">
                      <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={isSubmitting || isProductsLoading}
                      >
                        {isSubmitting ? "Submitting..." : "Add Review"}
                      </button>
                    </div>
                    <div className="col-lg-3">
                      <button
                        type="button"
                        className="btn btn-outline-secondary w-100"
                        onClick={handleReset}
                        disabled={isSubmitting}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewAdd;
