import React, { useState } from "react";
import PropTypes from "prop-types";
import { useFetchUsersQuery, useDeleteUserMutation } from "../../api/userApi";
import Navigation from "../../components/Common/Navigation";
import { SOCKET_URL } from "../../constants";
import { toast } from "react-toastify";
import Actions from "../../components/Common/Actions";
import DeleteModal from "../../components/Common/DeleteModal";
const Customers = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const {
    data: usersData,
    isLoading,
    error,
  } = useFetchUsersQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch users with pagination
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation(); // Delete user
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleDelete = async () => {
    if (!selectedUser) return;

    try {
      await deleteUser(selectedUser.id).unwrap();
      toast.success("User deleted successfully!");
      setModalVisible(false);
      setSelectedUser(null);
    } catch (err) {
      console.error("Error deleting user:", err);
      toast.error(err.data?.message || "Failed to delete user");
    }
  };

  const openDeleteModal = (user) => {
    setSelectedUser(user);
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
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="avatar-md bg-primary bg-opacity-10 rounded">
                  <iconify-icon
                    icon="solar:users-group-two-rounded-bold-duotone"
                    className="fs-32 text-primary avatar-title"
                  ></iconify-icon>
                </div>
                <div>
                  <h4 className="mb-0">All Customers</h4>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <p className="text-muted fw-medium fs-22 mb-0">
                  {usersData?.count || 0}
                </p>
                <div>
                  <span className="badge text-success bg-success-subtle fs-12">
                    <i className="bx bx-up-arrow-alt"></i>34.4%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="avatar-md bg-primary bg-opacity-10 rounded">
                  <iconify-icon
                    icon="solar:box-bold-duotone"
                    className="fs-32 text-primary avatar-title"
                  ></iconify-icon>
                </div>
                <div>
                  <h4 className="mb-0">Orders</h4>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <p className="text-muted fw-medium fs-22 mb-0">+4.5k</p>
                <div>
                  <span className="badge text-danger bg-danger-subtle fs-12">
                    <i className="bx bx-down-arrow-alt"></i>8.1%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="avatar-md bg-primary bg-opacity-10 rounded">
                  <iconify-icon
                    icon="solar:headphones-round-sound-bold-duotone"
                    className="fs-32 text-primary avatar-title"
                  ></iconify-icon>
                </div>
                <div>
                  <h4 className="mb-0">Services Request</h4>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <p className="text-muted fw-medium fs-22 mb-0">+1.03k</p>
                <div>
                  <span className="badge text-success bg-success-subtle fs-12">
                    <i className="bx bx-up-arrow-alt"></i>12.6%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="avatar-md bg-primary bg-opacity-10 rounded">
                  <iconify-icon
                    icon="solar:bill-list-bold-duotone"
                    className="fs-32 text-primary avatar-title"
                  ></iconify-icon>
                </div>
                <div>
                  <h4 className="mb-0">Invoice & Payment</h4>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <p className="text-muted fw-medium fs-22 mb-0">$38,908.00</p>
                <div>
                  <span className="badge text-success bg-success-subtle fs-12">
                    <i className="bx bx-up-arrow-alt"></i>45.9%
                  </span>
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
              <h4 className="card-title">All Customers List</h4>
            </div>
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
                    <th>Avatar</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Phone No.</th>
                    <th>Role</th>
                    <th>Created At</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan="9">Loading users...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="9">
                        {error.data?.message || "Failed to fetch customers"}
                      </td>
                    </tr>
                  ) : !usersData?.users?.length ? (
                    <tr>
                      <td colSpan="9">No users found.</td>
                    </tr>
                  ) : (
                    usersData.users.map((user) => (
                      <tr key={user.id}>
                        <td>
                          <div className="form-check">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={`customCheck${user.id}`}
                            />
                            <label
                              className="form-check-label"
                              htmlFor={`customCheck${user.id}`}
                            ></label>
                          </div>
                        </td>
                        <td>
                          <img
                            src={
                              user.avatar || "https://via.placeholder.com/40"
                            }
                            className="avatar-sm rounded-circle me-2"
                            alt="Avatar"
                          />
                        </td>
                        <td>{user.name || "N/A"}</td>
                        <td>{user.username || "N/A"}</td>
                        <td>{user.email || "N/A"}</td>
                        <td>{user.phoneNumber || "N/A"}</td>
                        <td>{user.role || "N/A"}</td>
                        <td>
                          {user.createdAt
                            ? new Date(user.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td>
                          <Actions
                            id={user.id}
                            name={user.name}
                            viewUrl={`/customer/${user.id}`}
                            editUrl={`/customer/${user.id}/edit`}
                            deleteAction={() => openDeleteModal(user)}
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              {modalVisible && selectedUser && (
                <DeleteModal
                  onConfirm={handleDelete}
                  onCancel={() => {
                    setModalVisible(false);
                    setSelectedUser(null);
                  }}
                  isVisible={modalVisible}
                  item={selectedUser}
                  itemType="user"
                />
              )}
            </div>
            <Navigation
              totalItems={usersData?.count || 0}
              itemNo={itemNo}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

Customers.propTypes = {
  // No props are passed to this component, so none are defined
};

export default Customers;
