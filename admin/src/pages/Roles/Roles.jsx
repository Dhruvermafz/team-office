import React, { useState } from "react";
import { useGetRolesQuery, useDeleteRoleMutation } from "../../api/roleApi";
import Navigation from "../../components/Common/Navigation";
import Actions from "../../components/Common/Actions";
import DeleteModal from "../../components/Common/DeleteModal";
const Roles = () => {
  const { data: rolesData, isLoading, error } = useGetRolesQuery();
  const [deleteRole] = useDeleteRoleMutation();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleDelete = async () => {
    if (selectedRole) {
      try {
        await deleteRole(selectedRole.role_id).unwrap();
      } catch (error) {
        console.error("Error deleting role:", error);
      } finally {
        setModalVisible(false);
        setSelectedRole(null);
      }
    }
  };

  return (
    <div className="container-xxl">
      <div className="card overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table align-middle mb-0 table-hover table-centered">
              <thead className="bg-light-subtle">
                <tr>
                  <th>Role Id</th>
                  <th>Username</th>
                  <th>Role Name</th>
                  <th>Is Admin</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan="5">Loading roles...</td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="5">
                      {error.data?.message ||
                        "Failed to fetch roles. Please try again."}
                    </td>
                  </tr>
                ) : !Array.isArray(rolesData?.roles) ||
                  !rolesData?.roles.length ? (
                  <tr>
                    <td colSpan="5">No roles found.</td>
                  </tr>
                ) : (
                  rolesData.roles.map((role) => (
                    <tr key={role.role_id}>
                      <td>{role.role_id}</td>
                      <td>{role.username}</td>
                      <td>
                        <span className="badge bg-light-subtle text-muted border py-1 px-2">
                          {role.role_name}
                        </span>
                      </td>
                      <td>{role.isAdmin ? "Yes" : "No"}</td>
                      <td>
                        <Actions
                          name={role.role_name}
                          deleteAction={() => {
                            setSelectedRole(role);
                            setModalVisible(true);
                          }}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <Navigation
          totalItems={rolesData?.count || 0}
          itemNo={10}
          onPageChange={() => {}}
        />
      </div>
      <DeleteModal
        onConfirm={handleDelete}
        isVisible={modalVisible}
        onCancel={() => setModalVisible(false)}
        item={selectedRole}
        itemType="role"
      />
    </div>
  );
};

export default Roles;
