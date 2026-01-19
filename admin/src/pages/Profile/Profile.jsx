import React from "react";
import { useParams } from "react-router-dom";
import avatar from "../../assets/images/users/avatar-1.jpg";
import { FaPhoneAlt, FaEnvelope, FaUsers, FaEdit } from "react-icons/fa";
import { useGetProfileQuery, useGetUserByIdQuery } from "../../api/userApi";

const Profile = () => {
  const { id } = useParams(); // Admin view: /profile/:id ; User view: /profile or /profile/me

  // Call both Hooks unconditionally
  const {
    data: profileData,
    isLoading: profileLoading,
    isError: profileError,
  } = useGetProfileQuery();

  // Use the skip option to avoid fetching when id is not present
  const {
    data: userByIdData,
    isLoading: userByIdLoading,
    isError: userByIdError,
  } = useGetUserByIdQuery(id, { skip: !id });

  // Determine which data to use based on the presence of id
  const isAdminView = !!id;
  const userData = isAdminView ? userByIdData : profileData;
  const isLoading = isAdminView ? userByIdLoading : profileLoading;
  const isError = isAdminView ? userByIdError : profileError;

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError || !userData) {
    return <p>Error loading profile data.</p>;
  }

  // Your API may have user under .user (e.g., response.data.user), or as root.
  // Adjust as needed:
  const userProfile = userData.user || userData;
  const address = userProfile.address;

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-xl-9 col-lg-8">
          <div className="card overflow-hidden">
            <div className="card-body">
              <div className="bg-primary profile-bg rounded-top position-relative mx-n3 mt-n3">
                <img
                  src={userProfile.avatar || avatar}
                  alt="Avatar"
                  className="avatar-xl border border-light border-3 rounded-circle position-absolute top-100 start-0 translate-middle ms-5"
                />
              </div>
              <div className="mt-5 d-flex flex-wrap align-items-center justify-content-between">
                <div>
                  <h4 className="mb-1">
                    {userProfile.name}{" "}
                    <i className="bx bxs-badge-check text-success align-middle"></i>
                  </h4>
                  <p className="mb-0">
                    {userProfile.role || "Project Head Manager"}
                  </p>
                </div>
                <div className="d-flex align-items-center gap-2 my-2 my-lg-0">
                  <a href="/settings" className="btn btn-info">
                    <FaEdit /> Edit Profile
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-4">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Personal Information</h4>
            </div>
            <div className="card-body">
              <div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <FaPhoneAlt className="fs-20 text-secondary" />
                  <p className="mb-0 fs-14">
                    Phone No.{" "}
                    <span className="text-dark fw-semibold">
                      {userProfile.phoneNumber}
                    </span>
                  </p>
                </div>

                <div className="d-flex align-items-center gap-2 mb-2">
                  <FaEnvelope className="fs-20 text-secondary" />
                  <p className="mb-0 fs-14">
                    Email{" "}
                    <a
                      href={`mailto:${userProfile.email}`}
                      className="text-primary fw-semibold"
                    >
                      {userProfile.email}
                    </a>
                  </p>
                </div>

                <div className="d-flex align-items-center gap-2 mb-2">
                  <FaUsers className="fs-20 text-secondary" />
                  <p className="mb-0 fs-14">
                    Role{" "}
                    <span className="text-dark fw-semibold">
                      {userProfile.role}
                    </span>
                  </p>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <i className="fs-20 text-secondary">✓</i>
                  <p className="mb-0 fs-14">
                    Status{" "}
                    <span className="badge bg-success-subtle text-success ms-1">
                      Active
                    </span>
                  </p>
                </div>
                {/* Optionally show address if available */}
                {address && (
                  <div className="mt-3">
                    <strong>Address:</strong>
                    <div className="fs-14">
                      {address.street}, {address.city}, {address.state}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
