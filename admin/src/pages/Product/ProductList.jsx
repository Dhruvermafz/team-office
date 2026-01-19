import React, { useState } from "react";
import {
  useFetchAllProductsQuery,
  useDeleteProductMutation,
} from "../../api/productApi";
import Navigation from "../../components/Common/Navigation";
import Actions from "../../components/Common/Actions";
import DeleteModal from "../../components/Common/DeleteModal";
import Export from "../../components/Common/Export";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemNo = 10; // Items per page
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const {
    data: productsData,
    isLoading,
    error,
  } = useFetchAllProductsQuery({
    page: currentPage,
    limit: itemNo,
  }); // Fetch products with server-side pagination
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDelete = async () => {
    if (!selectedProduct) return;

    try {
      await deleteProduct(selectedProduct.id).unwrap();
      toast.success("Product deleted successfully!");
      setModalVisible(false);
      setSelectedProduct(null);
    } catch (err) {
      console.error("Error deleting product:", err);
      toast.error(err.data?.message || "Failed to delete product");
    }
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center gap-1">
              <h4 className="card-title flex-grow-1">All Product List</h4>
              <Link to="/product/add" className="btn btn-sm btn-primary">
                Add Product
              </Link>
              <Export
                tableData={productsData?.products || []}
                fileName="products_list"
              />
            </div>
            <div className="table-responsive">
              <table className="table align-middle mb-0 table-hover table-centered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th style={{ width: "20px" }}>
                      <div className="form-check ms-1">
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
                    <th>Product Name</th>
                    <th>Price</th>
                    <th>SKU</th>
                    <th>Category</th>
                    <th>Rating</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan="7">Loading products...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="7">
                        {error.data?.message || "Failed to fetch products"}
                      </td>
                    </tr>
                  ) : !productsData?.products?.length ? (
                    <tr>
                      <td colSpan="7">No products found.</td>
                    </tr>
                  ) : (
                    productsData.products.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <div className="form-check ms-1">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={`customCheck-${product.id}`}
                            />
                            <label
                              className="form-check-label"
                              htmlFor={`customCheck-${product.id}`}
                            ></label>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div className="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                              <img
                                src={
                                  product.images?.[0] ||
                                  "https://via.placeholder.com/40"
                                }
                                alt="Product"
                                className="avatar-md"
                              />
                            </div>
                            <div>
                              <Link
                                to={`/product/${product.id}`}
                                className="text-dark fw-medium fs-15"
                              >
                                {product.name || "N/A"}
                              </Link>
                            </div>
                          </div>
                        </td>
                        <td>Rs {product.price?.toFixed(2) || "0.00"}</td>
                        <td>
                          <p className="mb-1 text-muted">
                            <span className="text-dark fw-medium">
                              {product.sku || "N/A"}
                            </span>
                          </p>
                        </td>
                        <td>
                          {product.categoryName || product.categoryId || "N/A"}
                        </td>
                        <td>
                          <span className="badge p-1 bg-light text-dark fs-12 me-1">
                            <i className="bx bxs-star align-text-top fs-14 text-warning me-1"></i>
                            {product.rating?.toFixed(1) || "0.0"}
                          </span>
                          {product.reviewCount || 0} Reviews
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <Link
                              to={`/product/${product.id}`}
                              className="btn btn-light btn-sm"
                            >
                              <iconify-icon
                                icon="solar:eye-broken"
                                className="align-middle fs-18"
                              ></iconify-icon>
                            </Link>
                            <Link
                              to={`/product/${product.id}/edit`}
                              className="btn btn-soft-primary btn-sm"
                            >
                              <iconify-icon
                                icon="solar:pen-2-broken"
                                className="align-middle fs-18"
                              ></iconify-icon>
                            </Link>
                            <button
                              onClick={() => openDeleteModal(product)}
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
              {modalVisible && selectedProduct && (
                <DeleteModal
                  onConfirm={handleDelete}
                  onCancel={() => {
                    setModalVisible(false);
                    setSelectedProduct(null);
                  }}
                  isVisible={modalVisible}
                  item={selectedProduct}
                  itemType="product"
                />
              )}
            </div>
            <Navigation
              totalItems={productsData?.count || 0}
              itemNo={itemNo}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
