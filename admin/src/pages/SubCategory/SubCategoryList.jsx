import React, { useState } from "react";
import {
  useGetSubcategoriesQuery,
  useDeleteSubcategoryMutation,
} from "../../api/subcategoryApi";
import Navigation from "../../components/Common/Navigation";
import Actions from "../../components/Common/Actions";
import DeleteModal from "../../components/Common/DeleteModal";
import Export from "../../components/Common/Export";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const SubCategoryList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const {
    data: subcategoriesData,
    isLoading,
    error,
  } = useGetSubcategoriesQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch subcategories with server-side pagination
  const [deleteSubcategory, { isLoading: isDeleting }] =
    useDeleteSubcategoryMutation();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDelete = async () => {
    if (!selectedSubCategory) return;

    try {
      await deleteSubcategory(selectedSubCategory.id).unwrap();
      toast.success("Subcategory deleted successfully!");
      setModalVisible(false);
      setSelectedSubCategory(null);
    } catch (err) {
      console.error("Error deleting subcategory:", err);
      toast.error(err.data?.message || "Failed to delete subcategory");
    }
  };

  const openDeleteModal = (subcategory) => {
    setSelectedSubCategory(subcategory);
    setModalVisible(true);
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center gap-1">
              <h4 className="card-title flex-grow-1">All Subcategories List</h4>
              <Link to="/subcategory/add" className="btn btn-sm btn-primary">
                Add Subcategory
              </Link>
              <Export
                tableData={subcategoriesData?.subcategories || []}
                fileName="subcategories_list"
              />
              <div className="dropdown">
                <a
                  href="#"
                  className="dropdown-toggle btn btn-sm btn-outline-light"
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
                      <th style={{ width: "20px" }}>
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="selectAllSubcategories"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="selectAllSubcategories"
                          ></label>
                        </div>
                      </th>
                      <th>Subcategory Name</th>
                      <th>Status</th>
                      <th>Created At</th>
                      <th>Category</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan="6">Loading subcategories...</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="6">
                          {error.data?.message ||
                            "Failed to fetch subcategories"}
                        </td>
                      </tr>
                    ) : !subcategoriesData?.subcategories?.length ? (
                      <tr>
                        <td colSpan="6">No subcategories found.</td>
                      </tr>
                    ) : (
                      subcategoriesData.subcategories.map((subcategory) => (
                        <tr key={subcategory.id}>
                          <td>
                            <div className="form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id={`customCheck-${subcategory.id}`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`customCheck-${subcategory.id}`}
                              ></label>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <p className="text-dark fw-medium fs-15 mb-0">
                                {subcategory.name || "N/A"}
                              </p>
                            </div>
                          </td>
                          <td>
                            {subcategory.isActive ? "Active" : "Inactive"}
                          </td>
                          <td>
                            {subcategory.createdAt
                              ? new Date(
                                  subcategory.createdAt
                                ).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            {subcategory.categoryName ||
                              subcategory.categoryId ||
                              "N/A"}
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link
                                to={`/subcategory/${subcategory.id}`}
                                className="btn btn-light btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:eye-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <Link
                                to={`/subcategory/${subcategory.id}/edit`}
                                className="btn btn-soft-primary btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:pen-2-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <button
                                onClick={() => openDeleteModal(subcategory)}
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
                {modalVisible && selectedSubCategory && (
                  <DeleteModal
                    onConfirm={handleDelete}
                    onCancel={() => {
                      setModalVisible(false);
                      setSelectedSubCategory(null);
                    }}
                    isVisible={modalVisible}
                    item={selectedSubCategory}
                    itemType="subcategory"
                  />
                )}
              </div>
            </div>
            <div className="card-footer border-top">
              <Navigation
                totalItems={subcategoriesData?.totalItems || 0}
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

export default SubCategoryList;
