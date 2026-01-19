import React, { useState } from "react";
import {
  useFetchAllReviewsQuery,
  useDeleteReviewMutation,
} from "../../api/reviewApi";
import Navigation from "../../components/Common/Navigation";
import Actions from "../../components/Common/Actions";
import DeleteModal from "../../components/Common/DeleteModal";
import Export from "../../components/Common/Export";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ReviewList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const [selectedReview, setSelectedReview] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const {
    data: reviewsData,
    isLoading,
    error,
  } = useFetchAllReviewsQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch reviews with server-side pagination
  const [deleteReview, { isLoading: isDeleting }] = useDeleteReviewMutation();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDelete = async () => {
    if (!selectedReview) return;

    try {
      await deleteReview(selectedReview.id).unwrap();
      toast.success("Review deleted successfully!");
      setModalVisible(false);
      setSelectedReview(null);
    } catch (err) {
      console.error("Error deleting review:", err);
      toast.error(err.data?.message || "Failed to delete review");
    }
  };

  const openDeleteModal = (review) => {
    setSelectedReview(review);
    setModalVisible(true);
  };

  const generateStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="bx bxs-star text-warning"></i>);
    }

    if (halfStar) {
      stars.push(
        <i key={fullStars} className="bx bxs-star-half text-warning"></i>
      );
    }

    for (let i = fullStars + (halfStar ? 1 : 0); i < 5; i++) {
      stars.push(<i key={i} className="bx bx-star text-muted"></i>);
    }

    return stars;
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center gap-1">
              <h4 className="card-title flex-grow-1">All Reviews List</h4>
              <Link to="/reviews/add" className="btn btn-sm btn-primary">
                Add Review
              </Link>
              <Export
                tableData={reviewsData?.reviews || []}
                fileName="reviews_list"
              />
              <div className="dropdown">
                <a
                  href="#"
                  className="dropdown-toggle btn btn-sm btn-outline-light"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  This Month
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="#!" className="dropdown-item">
                    Download
                  </a>
                  <a href="#!" className="dropdown-item">
                    Export
                  </a>
                  <a href="#!" className="dropdown-item">
                    Import
                  </a>
                </div>
              </div>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th style={{ width: "20px" }}>
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="selectAllReviews"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="selectAllReviews"
                          ></label>
                        </div>
                      </th>
                      <th>Product</th>
                      <th>Customer</th>
                      <th>Rating</th>
                      <th>Comment</th>
                      <th>Status</th>
                      <th>Created At</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan="8">Loading reviews...</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="8">
                          {error.data?.message || "Failed to fetch reviews"}
                        </td>
                      </tr>
                    ) : !reviewsData?.reviews?.length ? (
                      <tr>
                        <td colSpan="8">No reviews found.</td>
                      </tr>
                    ) : (
                      reviewsData.reviews.map((review) => (
                        <tr key={review.id}>
                          <td>
                            <div className="form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id={`customCheck-${review.id}`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`customCheck-${review.id}`}
                              ></label>
                            </div>
                          </td>
                          <td>
                            <Link
                              to={`/product/${review.productId}`}
                              className="text-dark fw-medium fs-15"
                            >
                              {review.productName || "N/A"}
                            </Link>
                          </td>
                          <td>
                            <Link
                              to={`/customer/${review.userId}`}
                              className="text-dark fw-medium fs-15"
                            >
                              {review.customerName || "N/A"}
                            </Link>
                          </td>
                          <td>{generateStars(review.rating || 0)}</td>
                          <td>{review.comment || "N/A"}</td>
                          <td>
                            <span
                              className={`badge ${
                                review.status === "Approved"
                                  ? "bg-success text-white"
                                  : review.status === "Rejected"
                                  ? "bg-danger text-white"
                                  : "bg-warning text-dark"
                              } px-2 py-1 fs-13`}
                            >
                              {review.status || "Pending"}
                            </span>
                          </td>
                          <td>
                            {review.createdAt
                              ? new Date(review.createdAt).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link
                                to={`/review/${review.id}`}
                                className="btn btn-light btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:eye-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <Link
                                to={`/review/${review.id}/edit`}
                                className="btn btn-soft-primary btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:pen-2-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <button
                                onClick={() => openDeleteModal(review)}
                                className="btn btn-soft-danger btn-sm"
                                disabled={isDeleting}
                              >
                                <iconify-icon
                                  icon="solar:trash-bin-minimalistic-2-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
                {modalVisible && selectedReview && (
                  <DeleteModal
                    onConfirm={handleDelete}
                    onCancel={() => {
                      setModalVisible(false);
                      setSelectedReview(null);
                    }}
                    isVisible={modalVisible}
                    item={selectedReview}
                    itemType="review"
                  />
                )}
              </div>
            </div>
            <div className="card-footer border-top">
              <Navigation
                totalItems={reviewsData?.totalItems || 0}
                itemNo={itemNo}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewList;
