import React, { useState } from "react";
import {
  useGetCouponsQuery,
  useDeleteCouponMutation,
} from "../../api/couponApi";
import Navigation from "../../components/Common/Navigation";
import Actions from "../../components/Common/Actions";
import Export from "../../components/Common/Export";
import CouponTemplate from "../../components/Coupons/CouponTemplate";
import DeleteModal from "../../components/Common/DeleteModal";
import { SOCKET_URL } from "../../constants";

const Coupons = () => {
  const { data: couponsData, isLoading, error } = useGetCouponsQuery(); // Fetch coupons
  const [deleteCoupon, { isLoading: isDeleting }] = useDeleteCouponMutation(); // Delete coupon
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleDelete = async () => {
    if (!selectedCoupon) return;

    try {
      await deleteCoupon(selectedCoupon.id).unwrap();
      setModalVisible(false);
      setSelectedCoupon(null);
    } catch (err) {
      console.error("Error deleting coupon:", err);
    }
  };

  const openDeleteModal = (coupon) => {
    setSelectedCoupon(coupon);
    setModalVisible(true);
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-lg-12">
          <div className="card bg-light-subtle">
            <div className="card-header border-0">
              <div className="row justify-content-between">
                <div className="col-lg-6">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <form className="app-search d-none d-md-block me-auto">
                        <div className="position-relative">
                          <input
                            type="search"
                            className="form-control"
                            placeholder="Search Coupons and Code"
                            autoComplete="off"
                          />
                          <iconify-icon
                            icon="solar:magnifer-broken"
                            className="search-widget-icon"
                          ></iconify-icon>
                        </div>
                      </form>
                    </div>
                    <div className="col-lg-4">
                      <h5 className="text-dark fw-medium mb-0">
                        {couponsData?.coupons?.length || 0}{" "}
                        <span className="text-muted">Items</span>
                      </h5>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="text-md-end mt-3 mt-md-0">
                    <button
                      type="button"
                      className="btn btn-outline-secondary me-1"
                    >
                      <i className="bx bx-cog me-1"></i>More Setting
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary me-1"
                    >
                      <i className="bx bx-filter-alt me-1"></i> Filters
                    </button>
                    <button type="button" className="btn btn-success me-1">
                      <i className="bx bx-plus"></i> New Coupons
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 col-xl-3">
          <div className="card bg-primary-subtle">
            <div className="card-body">
              <h4 className="mb-1">4 Coupons</h4>
              <p>Small nice summer coupons pack</p>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h3 className="text-primary fw-semibold">$140.00</h3>
                  <p className="mb-0">Duration: 1 Year</p>
                </div>
                <div>
                  <a href="#!" className="btn btn-primary">
                    Buy Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card bg-info-subtle">
            <div className="card-body">
              <h4 className="mb-1">8 Coupons</h4>
              <p>Medium nice summer coupons pack</p>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h3 className="text-info fw-semibold">$235.00</h3>
                  <p className="mb-0">Duration: 1 Year</p>
                </div>
                <div>
                  <a href="#!" className="btn btn-info">
                    Buy Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-12 col-xl-6">
          <CouponTemplate />
        </div>
      </div>

      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="card-title">All Coupons List</h4>
              </div>
              <Export />
            </div>
            <div>
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th style={{ width: "20px" }}>
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="selectAll"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="selectAll"
                          ></label>
                        </div>
                      </th>
                      <th>Code</th>
                      <th>Email</th>
                      <th>Max Redemptions</th>
                      <th>Status</th>
                      <th>Discount Type</th>
                      <th>Discount Value</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Applicable Products</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan="11">Loading coupons...</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="11">Failed to fetch coupons</td>
                      </tr>
                    ) : !couponsData?.coupons?.length ? (
                      <tr>
                        <td colSpan="11">No coupons found</td>
                      </tr>
                    ) : (
                      couponsData.coupons.map((coupon) => (
                        <tr key={coupon.id}>
                          <td>
                            <div className="form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id={`check-${coupon.id}`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`check-${coupon.id}`}
                              ></label>
                            </div>
                          </td>
                          <td>{coupon.code}</td>
                          <td>{coupon.email || "-"}</td>
                          <td>{coupon.max_redemptions || "-"}</td>
                          <td>
                            <span
                              className={`badge fs-12 ${
                                coupon.status === "active"
                                  ? "text-success bg-success-subtle"
                                  : "text-danger bg-danger-subtle"
                              }`}
                            >
                              {coupon.status}
                            </span>
                          </td>
                          <td>{coupon.discount_type}</td>
                          <td>{coupon.discount_value}</td>
                          <td>
                            {coupon.start_date
                              ? new Date(coupon.start_date).toLocaleDateString()
                              : "-"}
                          </td>
                          <td>
                            {coupon.end_date
                              ? new Date(coupon.end_date).toLocaleDateString()
                              : "-"}
                          </td>
                          <td>
                            {Array.isArray(coupon.applicable_products) &&
                            coupon.applicable_products.length > 0
                              ? coupon.applicable_products.join(", ")
                              : "All Products"}
                          </td>
                          <td>
                            <Actions
                              id={coupon.id}
                              name={coupon.code}
                              viewUrl={`${SOCKET_URL}/cart?coupon=${coupon.code}`}
                              editUrl={`/coupons/${coupon.id}/edit`}
                              deleteAction={() => openDeleteModal(coupon)}
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <Navigation />
          </div>
        </div>
      </div>

      {modalVisible && selectedCoupon && (
        <DeleteModal
          onConfirm={handleDelete}
          onCancel={() => {
            setModalVisible(false);
            setSelectedCoupon(null);
          }}
          isVisible={modalVisible}
          item={selectedCoupon}
          itemType="coupon"
        />
      )}
    </div>
  );
};

export default Coupons;
