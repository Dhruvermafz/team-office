import React from "react";
import { useParams } from "react-router-dom";
import { useGetUserByIdQuery } from "../../api/userApi";
import { useFetchOrdersQuery } from "../../api/orderApi";
import avatar from "../../assets/images/users/avatar-2.jpg";

const CustomerDetails = () => {
  const { id } = useParams(); // Extract the user ID from the URL params
  const {
    data: userData,
    isLoading: isUserLoading,
    error: userError,
  } = useGetUserByIdQuery(id); // Fetch user data
  const {
    data: ordersData,
    isLoading: isOrdersLoading,
    error: ordersError,
  } = useFetchOrdersQuery(); // Fetch all orders

  // Filter orders by userId (assuming orders contain userId)
  const userOrders =
    ordersData?.orders?.filter((order) => order.userId === id) || [];

  // Assume the first address from userData (if available) or null
  const address = userData?.user?.addresses?.[0] || null;

  if (isUserLoading || isOrdersLoading) return <div>Loading...</div>;
  if (userError)
    return (
      <div>
        Error fetching user data: {userError.data?.message || userError.message}
      </div>
    );
  if (ordersError)
    return (
      <div>
        Error fetching orders:{" "}
        {ordersError.data?.message || ordersError.message}
      </div>
    );

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-lg-4">
          <div className="card overflow-hidden">
            <div className="card-body">
              <div className="bg-primary profile-bg rounded-top p-5 position-relative mx-n3 mt-n3">
                <img
                  src={userData?.user?.avatar || avatar}
                  alt="User Avatar"
                  className="avatar-lg border border-light border-3 rounded-circle position-absolute top-100 start-0 translate-middle ms-5"
                />
              </div>
              <div className="mt-4 pt-3">
                <h4 className="mb-1">
                  {userData?.user?.name || "Michael A. Miner"}{" "}
                  <i className="bx bxs-badge-check text-success align-middle"></i>
                </h4>
                <div className="mt-2">
                  <a href="#!" className="link-primary fs-15">
                    @{userData?.user?.username || "michael_cus_2024"}
                  </a>
                  <p className="fs-15 mb-1 mt-1">
                    <span className="text-dark fw-semibold">Email: </span>
                    {userData?.user?.email || "michaelaminer@dayrep.com"}
                  </p>
                  <p className="fs-15 mb-0 mt-1">
                    <span className="text-dark fw-semibold">Phone: </span>
                    {userData?.user?.phoneNumber || "NOT FOUND!"}
                  </p>
                </div>
              </div>
            </div>
            <div className="card-footer border-top gap-1 hstack">
              <a href="#!" className="btn btn-primary w-100">
                Send Message
              </a>
              <a href="#!" className="btn btn-light w-100">
                Analytics
              </a>
              <a
                href="#!"
                className="btn btn-soft-dark d-inline-flex align-items-center justify-content-center rounded avatar-sm"
              >
                <i className="bx bx-edit-alt fs-18"></i>
              </a>
            </div>
          </div>

          <div className="card">
            <div className="card-header d-flex align-items-center justify-content-between">
              <div>
                <h4 className="card-title">Customer Details</h4>
              </div>
              <div>
                <span className="badge bg-success-subtle text-success px-2 py-1">
                  Active User
                </span>
              </div>
            </div>
            <div className="card-body py-2">
              <div className="table-responsive">
                <table className="table mb-0">
                  <tbody>
                    <tr>
                      <td className="px-0">
                        <p className="d-flex mb-0 align-items-center gap-1 fw-semibold text-dark">
                          Account ID:
                        </p>
                      </td>
                      <td className="text-dark fw-medium px-0">
                        {userData?.user?.id}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-0">
                        <p className="d-flex mb-0 align-items-center gap-1 fw-semibold text-dark">
                          Invoice Email:
                        </p>
                      </td>
                      <td className="text-dark fw-medium px-0">
                        {userData?.user?.email || "michaelaminer@dayrep.com"}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-0">
                        <p className="d-flex mb-0 align-items-center gap-1 fw-semibold text-dark">
                          Delivery Address:
                        </p>
                      </td>
                      <td className="text-dark fw-medium px-0">
                        {address
                          ? `${address.address}, ${address.city}, ${address.state}, ${address.country}, ${address.zipCode}`
                          : "Address not found"}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-0">
                        <p className="d-flex mb-0 align-items-center gap-1 fw-semibold text-dark">
                          Language:
                        </p>
                      </td>
                      <td className="text-dark fw-medium px-0">English</td>
                    </tr>
                    <tr>
                      <td className="px-0">
                        <p className="d-flex mb-0 align-items-center gap-1 fw-semibold text-dark">
                          Latest Invoice Id:
                        </p>
                      </td>
                      <td className="text-dark fw-medium px-0">
                        {userOrders?.[0]?.id ? `#${userOrders[0].id}` : "N/A"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <div className="d-flex align-items-center gap-2">
                <div className="d-block">
                  <h4 className="card-title mb-1">Latest Invoice</h4>
                  <p className="mb-0 text-muted">
                    Total {userOrders.length} files
                  </p>
                </div>
                <div className="ms-auto">
                  <a href="#!" className="btn btn-primary btn-sm">
                    View All
                  </a>
                </div>
              </div>
            </div>
            <div className="card-body">
              {userOrders.length === 0 ? (
                <p>No invoices found</p>
              ) : (
                userOrders.map((order) => (
                  <div
                    className="d-flex p-2 rounded align-items-center gap-2 bg-light-subtle"
                    key={order.id}
                  >
                    <div className="avatar bg-primary-subtle d-flex align-items-center justify-content-center rounded-circle">
                      <i className="text-primary fs-3">📄</i>
                    </div>
                    <div className="d-block">
                      <a href="#!" className="text-dark fw-medium">
                        Invoice Id #{order.id}
                      </a>
                      <p className="text-muted mb-0 fs-13">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                    <div className="ms-auto text-end">
                      <div className="dropdown">
                        <a
                          href="#"
                          className="dropdown-toggle arrow-none card-drop p-0"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <i className="ti ti-dots-vertical"></i>
                        </a>
                        <div className="dropdown-menu dropdown-menu-end">
                          <a
                            href="javascript:void(0);"
                            className="dropdown-item"
                          >
                            Download
                          </a>
                          <a
                            href="javascript:void(0);"
                            className="dropdown-item"
                          >
                            Share
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="row">
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h4 className="card-title mb-2 d-flex align-items-center gap-2">
                        Total Invoice
                      </h4>
                      <p className="text-muted fw-medium fs-22 mb-0">
                        {userOrders.length}
                      </p>
                    </div>
                    <div>
                      <div className="avatar-md bg-primary bg-opacity-10 rounded">
                        <iconify-icon
                          icon="solar:bill-list-bold-duotone"
                          className="fs-32 text-primary avatar-title"
                        ></iconify-icon>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h4 className="card-title mb-2 d-flex align-items-center gap-2">
                        Total Order
                      </h4>
                      <p className="text-muted fw-medium fs-22 mb-0">
                        {userOrders.length}
                      </p>
                    </div>
                    <div>
                      <div className="avatar-md bg-primary bg-opacity-10 rounded">
                        <iconify-icon
                          icon="solar:box-bold-duotone"
                          className="fs-32 text-primary avatar-title"
                        ></iconify-icon>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h4 className="card-title mb-2 d-flex align-items-center gap-2">
                        Total Expense
                      </h4>
                      <p className="text-muted fw-medium fs-22 mb-0">
                        $
                        {userOrders
                          .reduce(
                            (total, order) => total + (order.totalAmount || 0),
                            0
                          )
                          .toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <div className="avatar-md bg-primary bg-opacity-10 rounded">
                        <iconify-icon
                          icon="solar:chat-round-money-bold-duotone"
                          className="fs-32 text-primary avatar-title"
                        ></iconify-icon>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Transaction History</h4>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th>Invoice ID</th>
                      <th>Status</th>
                      <th>Total Amount</th>
                      <th>Due Date</th>
                      <th>Payment Method</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userOrders.length === 0 ? (
                      <tr>
                        <td colSpan="5">No transactions found</td>
                      </tr>
                    ) : (
                      userOrders.map((order) => (
                        <tr key={order.id}>
                          <td>
                            <a href="javascript:void(0);" className="text-body">
                              #{order.id}
                            </a>
                          </td>
                          <td>
                            <span
                              className={`badge px-2 py-1 ${
                                order.status === "completed"
                                  ? "bg-success-subtle text-success"
                                  : order.status === "cancelled"
                                  ? "bg-danger-subtle text-danger"
                                  : "bg-primary-subtle text-primary"
                              }`}
                            >
                              {order.status || "Pending"}
                            </span>
                          </td>
                          <td>${(order.totalAmount || 0).toFixed(2)}</td>
                          <td>
                            {order.dueDate
                              ? new Date(order.dueDate).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>{order.paymentMethod || "N/A"}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer border-top">
              <ul className="pagination pagination-rounded m-0 justify-content-end">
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
          <div className="row">
            <div className="col-lg-6">
              <div className="card">
                <div className="card-body text-center">
                  <img
                    src="assets/images/user-profile.png"
                    alt=""
                    className="img-fluid"
                  />
                  <h4>
                    <i className="bx bxs-coin-stack text-primary"></i> 3,764{" "}
                    <span className="text-muted fw-medium">Points Earned</span>
                  </h4>
                  <p className="mb-0">
                    Collect reward points with each purchase.
                  </p>
                </div>
                <div className="card-footer border-top gap-1 hstack">
                  <a href="#!" className="btn btn-primary w-100">
                    Earn Point
                  </a>
                  <a href="#!" className="btn btn-light w-100">
                    View Items
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex gap-3">
                    <div className="avatar bg-light d-flex align-items-center justify-content-center rounded-circle">
                      <i className="bx bx-down-arrow-alt fs-30"></i>
                    </div>
                    <div className="d-block">
                      <h4 className="text-dark fw-medium mb-1">
                        Payment Arrived
                      </h4>
                      <p className="mb-0 text-muted">23 min ago</p>
                    </div>
                    <div className="ms-auto">
                      <h4 className="text-dark fw-medium mb-1">$1,340</h4>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={userData?.user?.avatar || avatar}
                      alt="avatar"
                      className="avatar rounded-circle"
                    />
                    <div className="d-block">
                      <h4 className="text-dark fw-medium mb-1">
                        {userData?.user?.name || "Michael A. Miner"}
                      </h4>
                      <p className="mb-0 text-muted">Welcome Back</p>
                    </div>
                    <div className="ms-auto">
                      <span className="text-muted">
                        <a href="#!" className="link-reset fs-3">
                          <iconify-icon icon="solar:settings-bold"></iconify-icon>
                        </a>
                      </span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="d-flex align-items-center">
                      <h5 className="text-dark mb-0">
                        All Account{" "}
                        <span className="text-muted fw-normal ms-1">
                          <i className="bx bxs-circle fs-10"></i>
                        </span>
                        <span className="text-muted fw-normal ms-1">
                          Total Balance
                        </span>
                      </h5>
                      <div className="ms-auto">
                        <a href="#!" className="link-reset fw-medium">
                          UTS{" "}
                          <i className="bx bx-down-arrow-alt text-danger"></i>
                        </a>
                      </div>
                    </div>
                    <h3 className="fw-semibold mt-2 mb-0">
                      $
                      {userOrders
                        .reduce(
                          (total, order) => total + (order.totalAmount || 0),
                          0
                        )
                        .toFixed(2)}{" "}
                      <span className="fs-5 text-muted ms-1">+$232</span>
                    </h3>
                    <div id="chart2" className="apex-charts mt-3"></div>
                  </div>
                </div>
                <div className="card-footer border-top gap-1 hstack">
                  <a href="#!" className="btn btn-primary w-100">
                    Send
                  </a>
                  <a href="#!" className="btn btn-light w-100">
                    Receive
                  </a>
                  <a
                    href="#!"
                    className="btn btn-soft-dark d-inline-flex align-items-center justify-content-center rounded avatar-sm"
                  >
                    <i className="bx bx-plus fs-18"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
