import React, { useState } from "react";
import {
  useGetAttributesQuery,
  useDeleteAttributeMutation,
} from "../../api/attributesApi";
import Actions from "../../components/Common/Actions";
import Navigation from "../../components/Common/Navigation";
import DeleteModal from "../../components/Common/DeleteModal";
import { toast } from "react-toastify";

const Attributes = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAttribute, setSelectedAttribute] = useState(null);

  const {
    data: attributesData,
    isLoading,
    error,
  } = useGetAttributesQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch attributes with pagination
  const [deleteAttribute, { isLoading: isDeleting }] =
    useDeleteAttributeMutation(); // Delete attribute

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDelete = async () => {
    if (!selectedAttribute) return;

    try {
      await deleteAttribute(selectedAttribute.id).unwrap();
      toast.success("Attribute deleted successfully!");
      setModalVisible(false);
      setSelectedAttribute(null);
    } catch (err) {
      console.error("Error deleting attribute:", err);
      toast.error(err.data?.message || "Failed to delete attribute");
    }
  };

  const openDeleteModal = (attribute) => {
    setSelectedAttribute(attribute);
    setModalVisible(true);
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="card-title">All Attribute List</h4>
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
                    <th>ID</th>
                    <th>Variant</th>
                    <th>Value</th>
                    <th>Option</th>
                    <th>Created On</th>
                    <th>Published</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan="8">Loading attributes...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="8">
                        {error.data?.message || "Failed to fetch attributes"}
                      </td>
                    </tr>
                  ) : !attributesData?.attributes?.length ? (
                    <tr>
                      <td colSpan="8">No attributes found.</td>
                    </tr>
                  ) : (
                    attributesData.attributes.map((attribute) => (
                      <tr key={attribute.id}>
                        <td>
                          <div className="form-check">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={`customCheck${attribute.id}`}
                            />
                            <label
                              className="form-check-label"
                              htmlFor={`customCheck${attribute.id}`}
                            ></label>
                          </div>
                        </td>
                        <td>{attribute.id || "N/A"}</td>
                        <td>{attribute.variant || "N/A"}</td>
                        <td>{attribute.value || "N/A"}</td>
                        <td>{attribute.option || "N/A"}</td>
                        <td>
                          {attribute.createdAt
                            ? new Date(attribute.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td>
                          <div className="form-check form-switch">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              id={`flexSwitchCheck${attribute.id}`}
                              checked={attribute.published || false}
                              disabled
                            />
                          </div>
                        </td>
                        <td>
                          <Actions
                            id={attribute.id}
                            name={attribute.variant}
                            viewUrl={`/attribute/${attribute.id}`}
                            editUrl={`/attribute/${attribute.id}/edit`}
                            deleteAction={() => openDeleteModal(attribute)}
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              {modalVisible && selectedAttribute && (
                <DeleteModal
                  onConfirm={handleDelete}
                  onCancel={() => {
                    setModalVisible(false);
                    setSelectedAttribute(null);
                  }}
                  isVisible={modalVisible}
                  item={selectedAttribute}
                  itemType="attribute"
                />
              )}
            </div>
            <Navigation
              totalItems={attributesData?.count || 0}
              itemNo={itemNo}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attributes;
