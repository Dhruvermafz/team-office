import React, { useState } from "react";
import {
  useFetchOrdersQuery,
  useDeleteOrderMutation,
} from "../../api/orderApi";
import Navigation from "../../components/Common/Navigation";
import Actions from "../../components/Common/Actions";
import DeleteModal from "../../components/Common/DeleteModal";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const OrderList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const {
    data: ordersData,
    isLoading,
    error,
  } = useFetchOrdersQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch orders with pagination
  const [deleteOrder, { isLoading: isDeleting }] = useDeleteOrderMutation();

  // Calculate summary stats
  const stats =
    ordersData?.orders?.reduce(
      (acc, order) => {
        if (order.status === "Refunded") acc.refunded += 1;
        if (order.status === "Cancelled") acc.cancelled += 1;
        if (order.status === "Shipped") acc.shipped += 1;
        if (order.status === "Delivering") acc.delivering += 1;
        if (order.status === "Pending Review") acc.pendingReview += 1;
        if (order.paymentStatus === "Pending") acc.pendingPayment += 1;
        if (order.status === "Delivered") acc.delivered += 1;
        if (order.status === "In Progress") acc.inProgress += 1;
        return acc;
      },
      {
        refunded: 0,
        cancelled: 0,
        shipped: 0,
        delivering: 0,
        pendingReview: 0,
        pendingPayment: 0,
        delivered: 0,
        inProgress: 0,
      }
    ) || {};

  const handleDelete = async () => {
    if (!selectedOrder) return;

    try {
      await deleteOrder(selectedOrder.id).unwrap();
      toast.success("Order deleted successfully!");
      setModalVisible(false);
      setSelectedOrder(null);
    } catch (err) {
      console.error("Error deleting order:", err);
      toast.error(err.data?.message || "Failed to delete order");
    }
  };

  const openDeleteModal = (order) => {
    setSelectedOrder(order);
    setModalVisible(true);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">Payment Refund</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.refunded}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:chat-round-money-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">Order Cancel</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.cancelled}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:cart-cross-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">Order Shipped</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.shipped}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:box-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">Order Delivering</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.delivering}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:tram-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">Pending Review</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.pendingReview}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:clipboard-remove-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">Pending Payment</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.pendingPayment}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:clock-circle-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">Delivered</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.delivered}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:clipboard-check-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="card-title mb-2">In Progress</h4>
                  <p className="text-muted fw-medium fs-22 mb-0">
                    {stats.inProgress}
                  </p>
                </div>
                <div>
                  <div className="avatar-md bg-primary bg-opacity-10 rounded">
                    <iconify-icon
                      icon="solar:inbox-line-broken"
                      className="fs-32 text-primary avatar-title"
                    ></iconify-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="card-title">All Order List</h4>
              </div>
              <div className="dropdown">
                <a
                  href="#"
                  className="dropdown-toggle btn btn-sm btn-outline-light rounded"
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
                      <th>Order ID</th>
                      <th>Created at</th>
                      <th>Customer</th>
                      <th>Priority</th>
                      <th>Total</th>
                      <th>Payment Status</th>
                      <th>Items</th>
                      <th>Delivery Number</th>
                      <th>Order Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan="10">Loading orders...</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="10">
                          {error.data?.message || "Failed to fetch orders"}
                        </td>
                      </tr>
                    ) : !ordersData?.orders?.length ? (
                      <tr>
                        <td colSpan="10">No orders found.</td>
                      </tr>
                    ) : (
                      ordersData.orders.map((order) => (
                        <tr key={order.id}>
                          <td>{order.orderNumber || "N/A"}</td>
                          <td>
                            {order.createdAt
                              ? new Date(order.createdAt).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            <Link
                              to={`/customer/${order.userId}`}
                              className="link-primary fw-medium"
                            >
                              {order.customerName || "N/A"}
                            </Link>
                          </td>
                          <td>{order.priority || "N/A"}</td>
                          <td>${order.totalAmount?.toFixed(2) || "0.00"}</td>
                          <td>
                            <span
                              className={`badge ${
                                order.paymentStatus === "Paid"
                                  ? "bg-success text-white"
                                  : "bg-light text-dark"
                              } px-2 py-1 fs-13`}
                            >
                              {order.paymentStatus || "N/A"}
                            </span>
                          </td>
                          <td>{order.items?.length || "0"}</td>
                          <td>{order.deliveryNumber || "N/A"}</td>
                          <td>
                            <span
                              className={`badge ${
                                order.status === "Draft"
                                  ? "border border-secondary text-secondary"
                                  : "bg-primary text-white"
                              } px-2 py-1 fs-13`}
                            >
                              {order.status || "N/A"}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link
                                to={`/order/${order.id}`}
                                className="btn btn-light btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:eye-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <Link
                                to={`/order/${order.id}/edit`}
                                className="btn btn-soft-primary btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:pen-2-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <button
                                onClick={() => openDeleteModal(order)}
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
                {modalVisible && selectedOrder && (
                  <DeleteModal
                    onConfirm={handleDelete}
                    onCancel={() => {
                      setModalVisible(false);
                      setSelectedOrder(null);
                    }}
                    isVisible={modalVisible}
                    item={selectedOrder}
                    itemType="order"
                  />
                )}
              </div>
            </div>
            <Navigation
              totalItems={ordersData?.count || 0}
              itemNo={itemNo}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderList;
