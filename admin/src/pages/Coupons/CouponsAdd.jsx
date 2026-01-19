import React, { useState } from "react";
import { useFetchAllProductsQuery } from "../../api/productApi";
import { useAddCouponMutation } from "../../api/couponApi";
import { toast } from "react-toastify";

const CouponsAdd = () => {
  const {
    data: productsData,
    isLoading: isProductsLoading,
    error: productsError,
  } = useFetchAllProductsQuery(); // Fetch products
  const [addCoupon, { isLoading: isAddingCoupon }] = useAddCouponMutation(); // Add coupon
  const [couponData, setCouponData] = useState({
    code: "",
    email: "",
    duration: "once",
    duration_in_months: "",
    redeem_by: "",
    max_redemptions: "",
    times_redeemed: 0,
    percent_off: "",
    amount_off: "",
    currency: "",
    metadata: "",
    status: "active",
    discount_type: "percentage",
    discount_value: "",
    applicable_products: [],
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCouponData({
      ...couponData,
      [name]: value || "", // Ensure empty inputs are set as empty strings
    });
  };

  const handleRadioChange = (e) => {
    setCouponData({
      ...couponData,
      status: e.target.value,
    });
  };

  const handleDiscountTypeChange = (e) => {
    setCouponData({
      ...couponData,
      discount_type: e.target.value,
      percent_off:
        e.target.value === "percentage" ? couponData.discount_value : "",
      amount_off:
        e.target.value === "fixed_amount" ? couponData.discount_value : "",
      discount_value: "", // Reset discount_value when type changes
    });
  };

  const handleProductChange = (e) => {
    const selectedProducts = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    setCouponData({
      ...couponData,
      applicable_products: selectedProducts,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Basic form validation
    if (!couponData.code.trim()) {
      toast.error("Coupon code is required!");
      return;
    }
    if (!couponData.discount_type) {
      toast.error("Discount type is required!");
      return;
    }
    if (
      couponData.discount_type !== "free_shipping" &&
      !couponData.discount_value
    ) {
      toast.error("Discount value is required!");
      return;
    }

    // Prepare payload, omitting unnecessary fields
    const payload = {
      code: couponData.code,
      email: couponData.email || null,
      duration: couponData.duration,
      duration_in_months: couponData.duration_in_months
        ? parseInt(couponData.duration_in_months)
        : null,
      redeem_by: couponData.redeem_by || null,
      max_redemptions: couponData.max_redemptions
        ? parseInt(couponData.max_redemptions)
        : null,
      times_redeemed: couponData.times_redeemed,
      percent_off:
        couponData.discount_type === "percentage"
          ? parseFloat(couponData.discount_value)
          : null,
      amount_off:
        couponData.discount_type === "fixed_amount"
          ? parseFloat(couponData.discount_value)
          : null,
      currency: couponData.currency || null,
      metadata: couponData.metadata || null,
      status: couponData.status,
      discount_type: couponData.discount_type,
      start_date: couponData.start_date || null,
      end_date: couponData.end_date || null,
      applicable_products: couponData.applicable_products.length
        ? couponData.applicable_products
        : null,
    };

    try {
      await addCoupon(payload).unwrap();
      toast.success("Coupon added successfully!");
      // Reset form
      setCouponData({
        code: "",
        email: "",
        duration: "once",
        duration_in_months: "",
        redeem_by: "",
        max_redemptions: "",
        times_redeemed: 0,
        percent_off: "",
        amount_off: "",
        currency: "",
        metadata: "",
        status: "active",
        discount_type: "percentage",
        discount_value: "",
        applicable_products: [],
      });
    } catch (error) {
      console.error("Error adding coupon:", error);
      toast.error(
        error.data?.message || "An error occurred while adding the coupon."
      );
    }
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-lg-5">
          {/* Coupon Status */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Coupon Status</h4>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-lg-4">
                  <div className="d-flex gap-2 align-items-center">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="status"
                        id="activeStatus"
                        value="active"
                        checked={couponData.status === "active"}
                        onChange={handleRadioChange}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="activeStatus"
                      >
                        Active
                      </label>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="status"
                      id="inactiveStatus"
                      value="inactive"
                      checked={couponData.status === "inactive"}
                      onChange={handleRadioChange}
                    />
                    <label
                      className="form-check-label"
                      htmlFor="inactiveStatus"
                    >
                      Inactive
                    </label>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="status"
                      id="futurePlanStatus"
                      value="future_plan"
                      checked={couponData.status === "future_plan"}
                      onChange={handleRadioChange}
                    />
                    <label
                      className="form-check-label"
                      htmlFor="futurePlanStatus"
                    >
                      Future Plan
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Date Schedule */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Date Schedule</h4>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="start-date" className="form-label text-dark">
                    Start Date
                  </label>
                  <input
                    type="date"
                    id="start-date"
                    className="form-control"
                    name="start_date"
                    value={couponData.start_date || ""}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="end-date" className="form-label text-dark">
                    End Date
                  </label>
                  <input
                    type="date"
                    id="end-date"
                    className="form-control"
                    name="end_date"
                    value={couponData.end_date || ""}
                    onChange={handleInputChange}
                  />
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Coupon Information</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="coupons-code" className="form-label">
                        Coupons Code
                      </label>
                      <input
                        type="text"
                        id="coupons-code"
                        name="code"
                        className="form-control"
                        placeholder="Enter coupon code"
                        value={couponData.code}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="coupons-email" className="form-label">
                        Coupon Email (Optional)
                      </label>
                      <input
                        type="email"
                        id="coupons-email"
                        name="email"
                        className="form-control"
                        placeholder="Enter email address"
                        value={couponData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="coupons-limits" className="form-label">
                        Coupons Limits
                      </label>
                      <input
                        type="number"
                        id="coupons-limits"
                        name="max_redemptions"
                        className="form-control"
                        placeholder="Enter limit number"
                        value={couponData.max_redemptions}
                        onChange={handleInputChange}
                        min="1"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="currency" className="form-label">
                        Currency (Optional)
                      </label>
                      <input
                        type="text"
                        id="currency"
                        name="currency"
                        className="form-control"
                        placeholder="Enter currency (e.g., USD)"
                        value={couponData.currency}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="duration" className="form-label">
                        Duration
                      </label>
                      <select
                        id="duration"
                        name="duration"
                        className="form-select"
                        value={couponData.duration}
                        onChange={handleInputChange}
                      >
                        <option value="once">Once</option>
                        <option value="repeating">Repeating</option>
                        <option value="forever">Forever</option>
                      </select>
                    </div>
                  </div>
                  {couponData.duration === "repeating" && (
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label
                          htmlFor="duration_in_months"
                          className="form-label"
                        >
                          Duration in Months
                        </label>
                        <input
                          type="number"
                          id="duration_in_months"
                          name="duration_in_months"
                          className="form-control"
                          placeholder="Enter months"
                          value={couponData.duration_in_months}
                          onChange={handleInputChange}
                          min="1"
                        />
                      </div>
                    </div>
                  )}
                  <div className="col-lg-12">
                    <div className="mb-3">
                      <label htmlFor="metadata" className="form-label">
                        Metadata (Optional)
                      </label>
                      <input
                        type="text"
                        id="metadata"
                        name="metadata"
                        className="form-control"
                        placeholder="Enter metadata"
                        value={couponData.metadata}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                <h4 className="card-title mb-3 mt-2">Coupons Types</h4>
                <div className="row mb-3">
                  <div className="col-lg-4">
                    <div className="d-flex gap-2 align-items-center">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="discount_type"
                          id="freeShipping"
                          value="free_shipping"
                          checked={couponData.discount_type === "free_shipping"}
                          onChange={handleDiscountTypeChange}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="freeShipping"
                        >
                          Free Shipping
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="discount_type"
                        id="percentageDiscount"
                        value="percentage"
                        checked={couponData.discount_type === "percentage"}
                        onChange={handleDiscountTypeChange}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="percentageDiscount"
                      >
                        Percentage
                      </label>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="discount_type"
                        id="fixedAmount"
                        value="fixed_amount"
                        checked={couponData.discount_type === "fixed_amount"}
                        onChange={handleDiscountTypeChange}
                      />
                      <label className="form-check-label" htmlFor="fixedAmount">
                        Fixed Amount
                      </label>
                    </div>
                  </div>
                </div>

                {couponData.discount_type !== "free_shipping" && (
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="mb-3">
                        <label htmlFor="discount-value" className="form-label">
                          Discount Value
                        </label>
                        <input
                          type="number"
                          id="discount-value"
                          name="discount_value"
                          className="form-control"
                          placeholder={
                            couponData.discount_type === "percentage"
                              ? "Enter percentage (e.g., 10)"
                              : "Enter amount (e.g., 50)"
                          }
                          value={couponData.discount_value}
                          onChange={handleInputChange}
                          min="0"
                          step={
                            couponData.discount_type === "percentage"
                              ? "1"
                              : "0.01"
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="row">
                  <div className="col-lg-12">
                    <div className="mb-3">
                      <label
                        htmlFor="product-categories"
                        className="form-label"
                      >
                        Discount Products
                      </label>
                      {isProductsLoading ? (
                        <p>Loading products...</p>
                      ) : productsError ? (
                        <p className="text-danger">Failed to load products</p>
                      ) : (
                        <select
                          id="product-categories"
                          className="form-select"
                          multiple
                          value={couponData.applicable_products}
                          onChange={handleProductChange}
                        >
                          {productsData?.products?.map((product) => (
                            <option key={product.id} value={product.id}>
                              {product.name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  className="btn btn-primary mt-3"
                  type="submit"
                  disabled={isAddingCoupon}
                >
                  {isAddingCoupon ? "Adding Coupon..." : "Add Coupon"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CouponsAdd;
