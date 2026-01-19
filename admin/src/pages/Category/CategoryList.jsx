import React, { useState } from "react";
import {
  useFetchCategoriesQuery,
  useDeleteCategoryMutation,
} from "../../api/categoryApi";
import Navigation from "../../components/Common/Navigation";
import DeleteModal from "../../components/Common/DeleteModal";
import Actions from "../../components/Common/Actions";
import Export from "../../components/Common/Export";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const CategoryList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const {
    data: categoriesData,
    isLoading,
    error,
  } = useFetchCategoriesQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch categories with server-side pagination
  const [deleteCategory, { isLoading: isDeleting }] =
    useDeleteCategoryMutation();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDelete = async () => {
    if (!selectedCategory) return;

    try {
      await deleteCategory(selectedCategory.id).unwrap();
      toast.success("Category deleted successfully!");
      setModalVisible(false);
      setSelectedCategory(null);
    } catch (err) {
      console.error("Error deleting category:", err);
      toast.error(err.data?.message || "Failed to delete category");
    }
  };

  const openDeleteModal = (category) => {
    setSelectedCategory(category);
    setModalVisible(true);
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center gap-1">
              <h4 className="card-title flex-grow-1">All Categories List</h4>
              <Link to="/category/add" className="btn btn-sm btn-primary">
                Add Category
              </Link>
              <Export
                tableData={categoriesData?.categories || []}
                fileName="categories_list"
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
                            id="selectAllCategories"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="selectAllCategories"
                          ></label>
                        </div>
                      </th>
                      <th>Category Name</th>
                      <th>Slug</th>
                      <th>Status</th>
                      <th>Product Count</th>
                      <th>Subcategory Count</th>
                      <th>Created At</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan="8">Loading categories...</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="8">
                          {error.data?.message || "Failed to fetch categories"}
                        </td>
                      </tr>
                    ) : !categoriesData?.categories?.length ? (
                      <tr>
                        <td colSpan="8">No categories found.</td>
                      </tr>
                    ) : (
                      categoriesData.categories.map((category) => (
                        <tr key={category.id}>
                          <td>
                            <div className="form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id={`customCheck-${category.id}`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`customCheck-${category.id}`}
                              ></label>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <p className="text-dark fw-medium fs-15 mb-0">
                                {category.name || "N/A"}
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <p className="text-dark fw-medium fs-15 mb-0">
                                {category.slug || "N/A"}
                              </p>
                            </div>
                          </td>
                          <td>{category.isActive ? "Active" : "Inactive"}</td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <p className="text-dark fw-medium fs-15 mb-0">
                                {category.productCount || 0}
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <p className="text-dark fw-medium fs-15 mb-0">
                                {category.subcategoryCount || 0}
                              </p>
                            </div>
                          </td>
                          <td>
                            {category.createdAt
                              ? new Date(
                                  category.createdAt
                                ).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link
                                to={`/category/${category.id}`}
                                className="btn btn-light btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:eye-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <Link
                                to={`/category/${category.id}/edit`}
                                className="btn btn-soft-primary btn-sm"
                              >
                                <iconify-icon
                                  icon="solar:pen-2-broken"
                                  className="align-middle fs-18"
                                ></iconify-icon>
                              </Link>
                              <button
                                onClick={() => openDeleteModal(category)}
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
                {modalVisible && selectedCategory && (
                  <DeleteModal
                    onConfirm={handleDelete}
                    onCancel={() => {
                      setModalVisible(false);
                      setSelectedCategory(null);
                    }}
                    isVisible={modalVisible}
                    item={selectedCategory}
                    itemType="category"
                  />
                )}
              </div>
            </div>
            <div className="card-footer border-top">
              <Navigation
                totalItems={categoriesData?.totalItems || 0}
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

export default CategoryList;
