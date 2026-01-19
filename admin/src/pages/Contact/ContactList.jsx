import React, { useState } from "react";
import {
  useGetQueriesQuery,
  useDeleteQueryMutation,
} from "../../api/contactApi";
import Navigation from "../../components/Common/Navigation";
import Export from "../../components/Common/Export";
import DeleteModal from "../../components/Common/DeleteModal";
import Actions from "../../components/Common/Actions";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ContactList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const {
    data: queriesData,
    isLoading,
    error,
  } = useGetQueriesQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch queries with pagination
  const [deleteQuery, { isLoading: isDeleting }] = useDeleteQueryMutation();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDelete = async () => {
    if (!selectedQuery) return;

    try {
      await deleteQuery(selectedQuery.id).unwrap();
      toast.success("Query deleted successfully!");
      setModalVisible(false);
      setSelectedQuery(null);
    } catch (err) {
      console.error("Error deleting query:", err);
      toast.error(err.data?.message || "Failed to delete query");
    }
  };

  const openDeleteModal = (query) => {
    setSelectedQuery(query);
    setModalVisible(true);
  };

  const generateEmailLink = (email, message) => {
    return `mailto:${email}?subject=RE: ${encodeURIComponent(message)}`;
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center gap-1">
              <h4 className="card-title flex-grow-1">All Contact Queries</h4>
              <Export
                tableData={queriesData?.contacts || []}
                fileName="contacts_list"
              />
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th style={{ width: "20px" }}>
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="selectAllQueries"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="selectAllQueries"
                          ></label>
                        </div>
                      </th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Message</th>
                      <th>Created At</th>
                      <th>Last Updated</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan="7">Loading queries...</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="7">
                          {error.data?.message || "Failed to fetch queries"}
                        </td>
                      </tr>
                    ) : !queriesData?.contacts?.length ? (
                      <tr>
                        <td colSpan="7">No queries found.</td>
                      </tr>
                    ) : (
                      queriesData.contacts.map((query) => (
                        <tr key={query.id}>
                          <td>
                            <div className="form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id={`check-${query.id}`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`check-${query.id}`}
                              ></label>
                            </div>
                          </td>
                          <td>{query.name || "N/A"}</td>
                          <td>{query.email || "N/A"}</td>
                          <td>{query.message || "N/A"}</td>
                          <td>
                            {query.createdAt
                              ? new Date(query.createdAt).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            {query.updatedAt
                              ? new Date(query.updatedAt).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link
                                to={`/contact/${query.id}`}
                                className="btn btn-light btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:eye-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <a
                                href={generateEmailLink(
                                  query.email,
                                  query.message
                                )}
                                className="btn btn-soft-primary btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:pen-2-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </a>
                              <button
                                onClick={() => openDeleteModal(query)}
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
                {modalVisible && selectedQuery && (
                  <DeleteModal
                    onConfirm={handleDelete}
                    onCancel={() => {
                      setModalVisible(false);
                      setSelectedQuery(null);
                    }}
                    isVisible={modalVisible}
                    item={selectedQuery}
                    itemType="query"
                  />
                )}
              </div>
            </div>
            <div className="card-footer border-top">
              <Navigation
                totalItems={queriesData?.totalItems || 0}
                itemNo={itemNo}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactList;
