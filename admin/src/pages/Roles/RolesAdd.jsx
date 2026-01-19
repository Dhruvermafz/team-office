import React, { useState } from "react";
import { useAssignRoleMutation, useGetRolesQuery } from "../../api/roleApi";
import { useFetchUsersQuery } from "../../api/userApi"; // For user selection
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const RolesAdd = () => {
  const [formData, setFormData] = useState({
    role_name: "",
    workspace: "",
    tags: [],
    userId: "", // Changed from username to userId
    isActive: true,
  });
  const [error, setError] = useState("");

  const { data: rolesData, isLoading: isRolesLoading } = useGetRolesQuery();
  const { data: usersData, isLoading: isUsersLoading } = useFetchUsersQuery(); // Fetch users
  const [assignRole, { isLoading: isSubmitting }] = useAssignRoleMutation();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleTagsChange = (e) => {
    const selectedTags = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    setFormData({ ...formData, tags: selectedTags });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate fields
    if (!formData.role_name || !formData.workspace || !formData.userId) {
      setError("Role Name, Workspace, and User are required.");
      return;
    }

    try {
      await assignRole({
        roleName: formData.role_name,
        workspace: formData.workspace,
        tags: formData.tags,
        userId: formData.userId,
        isActive: formData.isActive,
      }).unwrap();

      toast.success("Role assigned successfully!");
      setFormData({
        role_name: "",
        workspace: "",
        tags: [],
        userId: "",
        isActive: true,
      });
      navigate("/roles"); // Navigate to roles list
    } catch (err) {
      console.error("Error assigning role:", err);
      setError(err.data?.message || "Failed to assign role");
    }
  };

  const handleReset = () => {
    setFormData({
      role_name: "",
      workspace: "",
      tags: [],
      userId: "",
      isActive: true,
    });
    setError("");
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Assign Role</h4>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {isRolesLoading || isUsersLoading ? (
                <p>Loading...</p>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    {/* Role Name */}
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label htmlFor="role_name" className="form-label">
                          Role Name
                        </label>
                        <select
                          className="form-control"
                          id="role_name"
                          name="role_name"
                          value={formData.role_name}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select Role</option>
                          {rolesData?.roles?.map((role) => (
                            <option key={role.id} value={role.name}>
                              {role.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Workspace */}
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label htmlFor="workspace" className="form-label">
                          Workspace
                        </label>
                        <select
                          className="form-control"
                          id="workspace"
                          name="workspace"
                          value={formData.workspace}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select Workspace</option>
                          <option value="Facebook">Facebook</option>
                          <option value="Slack">Slack</option>
                          <option value="Zoom">Zoom</option>
                          <option value="Analytics">Analytics</option>
                          <option value="Meet">Meet</option>
                          <option value="Mail">Mail</option>
                          <option value="Stripe">Stripe</option>
                        </select>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label htmlFor="tags" className="form-label">
                          Tags
                        </label>
                        <select
                          className="form-control"
                          id="tags"
                          name="tags"
                          multiple
                          value={formData.tags}
                          onChange={handleTagsChange}
                        >
                          <option value="Manager">Manager</option>
                          <option value="Product">Product</option>
                          <option value="Data">Data</option>
                          <option value="Designer">Designer</option>
                          <option value="Supporter">Supporter</option>
                          <option value="System Design">System Design</option>
                          <option value="QA">QA</option>
                        </select>
                      </div>
                    </div>

                    {/* User Selection */}
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label htmlFor="userId" className="form-label">
                          User
                        </label>
                        <select
                          className="form-control"
                          id="userId"
                          name="userId"
                          value={formData.userId}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select User</option>
                          {usersData?.users?.map((user) => (
                            <option key={user.id} value={user.id}>
                              {user.username || user.email || "Unnamed User"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* User Status */}
                    <div className="col-lg-6">
                      <p className="mb-2">Role Status</p>
                      <div className="d-flex gap-2 align-items-center">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="isActive"
                            id="active"
                            value={true}
                            checked={formData.isActive === true}
                            onChange={() =>
                              setFormData({ ...formData, isActive: true })
                            }
                          />
                          <label className="form-check-label" htmlFor="active">
                            Active
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="isActive"
                            id="inactive"
                            value={false}
                            checked={formData.isActive === false}
                            onChange={() =>
                              setFormData({ ...formData, isActive: false })
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="inactive"
                          >
                            Inactive
                          </label>
                        </div>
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
                          disabled={
                            isSubmitting || isRolesLoading || isUsersLoading
                          }
                        >
                          {isSubmitting ? "Assigning..." : "Assign Role"}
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
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RolesAdd;
