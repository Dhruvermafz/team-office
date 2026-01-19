import React from "react";
import { useFetchOrdersQuery, useDeleteOrderMutation } from "../api/orderApi";
import { useGetProductCountQuery } from "../api/productApi";
import axios from "axios";
import { API_URL } from "../constants";
const Dashboard = () => {
  // Orders, returns, cancellations from RTK Query
  const { data: ordersData, isLoading: ordersLoading } = useFetchOrdersQuery();
  const [deleteOrder] = useDeleteOrderMutation();

  // Product count from RTK Query
  const { data: productCountData } = useGetProductCountQuery();

  // For returns and cancellations, we use extra API endpoints (not in RTK Query yet)
  // You can refactor these into the RTK Query slice if desired
  const [returns, setReturns] = React.useState(0);
  const [cancellations, setCancellations] = React.useState(0);
  const [loadingStats, setLoadingStats] = React.useState(true);

  React.useEffect(() => {
    const fetchExtraStats = async () => {
      try {
        const returnResponse = await axios.get(
          `${API_URL}/order/status/return`
        );
        const cancellationResponse = await axios.get(
          `${API_URL}/order/status/cancel`
        );
        setReturns(returnResponse.data.totalReturns || 0);
        setCancellations(cancellationResponse.data.totalCancellations || 0);
      } catch (error) {
        setReturns(0);
        setCancellations(0);
      } finally {
        setLoadingStats(false);
      }
    };
    fetchExtraStats();
  }, []);

  const handleDelete = async (orderId) => {
    try {
      await deleteOrder(orderId).unwrap();
      // RTK Query will refetch orders due to invalidatesTags
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  if (ordersLoading || loadingStats) {
    return <p>Loading dashboard...</p>;
  }

  const orders = ordersData?.orders || [];
  const totalOrders = ordersData?.totalOrders || orders.length;
  const products = productCountData?.count || 0;

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Orders */}
        <div className="col-md-3">
          <div className="card overflow-hidden">
            <div className="card-body">
              <div className="row">
                <div className="col-6">
                  <div className="avatar-md bg-soft-primary rounded">
                    <i className="bx bx-cart avatar-title fs-24 text-primary"></i>
                  </div>
                </div>
                <div className="col-6 text-end">
                  <p className="text-muted mb-0 text-truncate">Orders</p>
                  <h3 className="text-dark mt-1 mb-0">{totalOrders}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Products */}
        <div className="col-md-3">
          <div className="card overflow-hidden">
            <div className="card-body">
              <div className="row">
                <div className="col-6">
                  <div className="avatar-md bg-soft-primary rounded">
                    <i className="bx bx-package avatar-title fs-24 text-primary"></i>
                  </div>
                </div>
                <div className="col-6 text-end">
                  <p className="text-muted mb-0 text-truncate">Products</p>
                  <h3 className="text-dark mt-1 mb-0">{products}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Returns */}
        <div className="col-md-3">
          <div className="card overflow-hidden">
            <div className="card-body">
              <div className="row">
                <div className="col-6">
                  <div className="avatar-md bg-soft-primary rounded">
                    <i className="bx bx-refresh avatar-title fs-24 text-primary"></i>
                  </div>
                </div>
                <div className="col-6 text-end">
                  <p className="text-muted mb-0 text-truncate">Returns</p>
                  <h3 className="text-dark mt-1 mb-0">{returns}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Cancellations */}
        <div className="col-md-3">
          <div className="card overflow-hidden">
            <div className="card-body">
              <div className="row">
                <div className="col-6">
                  <div className="avatar-md bg-soft-primary rounded">
                    <i className="bx bx-x-circle avatar-title fs-24 text-primary"></i>
                  </div>
                </div>
                <div className="col-6 text-end">
                  <p className="text-muted mb-0 text-truncate">Cancellations</p>
                  <h3 className="text-dark mt-1 mb-0">{cancellations}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Orders Table */}
      <div className="row">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <h4 className="card-title">Recent Orders</h4>
                <a href="#!" className="btn btn-sm btn-soft-primary">
                  <i className="bx bx-plus me-1"></i>Create Order
                </a>
              </div>
            </div>
            <div className="table-responsive table-centered">
              <table className="table mb-0">
                <thead className="bg-light bg-opacity-50">
                  <tr>
                    <th className="ps-3">Order ID</th>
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
                  {orders.map((order) => (
                    <tr>
                      <td>{order.orderNumber}</td>
                      <td>{new Date(order.date).toLocaleDateString()}</td>
                      <td>
                        <a href="#!" className="link-primary fw-medium">
                          {order.customerName}
                        </a>
                      </td>
                      <td>{order.type}</td>
                      <td>${order.amount.toFixed(2)}</td>
                      <td>
                        <span
                          className={`badge ${
                            order.paymentStatus === "Paid"
                              ? "bg-success text-white"
                              : "bg-light text-dark"
                          } px-2 py-1 fs-13`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td>{order.quantity}</td>
                      <td>{order.notes || "-"}</td>
                      <td>
                        <span
                          className={`badge ${
                            order.status === "Draft"
                              ? "border border-secondary text-secondary"
                              : "bg-primary text-white"
                          } px-2 py-1 fs-13`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <a href="#!" className="btn btn-light btn-sm">
                            <iconify-icon
                              icon="solar:eye-broken"
                              className="align-middle fs-18"
                            ></iconify-icon>
                          </a>
                          <a href="#!" className="btn btn-soft-primary btn-sm">
                            <iconify-icon
                              icon="solar:pen-2-broken"
                              className="align-middle fs-18"
                            ></iconify-icon>
                          </a>
                          <button
                            onClick={() => deleteOrder(order.id)}
                            className="btn btn-soft-danger btn-sm"
                          >
                            <iconify-icon
                              icon="solar:trash-bin-minimalistic-2-broken"
                              className="align-middle fs-18"
                            ></iconify-icon>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card-footer border-top">
              <div className="row g-3">
                <div className="col-sm">
                  <div className="text-muted">
                    Showing
                    <span className="fw-semibold"> {orders.length} </span>
                    of
                    <span className="fw-semibold"> {totalOrders} </span>
                    orders
                  </div>
                </div>
                <div className="col-sm-auto">
                  {/* Pagination can be implemented here */}
                  <ul className="pagination m-0">
                    <li className="page-item">
                      <a href="#" className="page-link">
                        <i className="bx bx-left-arrow-alt"></i>
                      </a>
                    </li>
                    <li className="page-item active">
                      <a href="#" className="page-link">
                        1
                      </a>
                    </li>
                    <li className="page-item">
                      <a href="#" className="page-link">
                        2
                      </a>
                    </li>
                    <li className="page-item">
                      <a href="#" className="page-link">
                        3
                      </a>
                    </li>
                    <li className="page-item">
                      <a href="#" className="page-link">
                        <i className="bx bx-right-arrow-alt"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
