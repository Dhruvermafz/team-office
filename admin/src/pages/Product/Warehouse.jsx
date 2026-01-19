import React, { useState } from "react";
import Navigation from "../../components/Common/Navigation";
import { BsBoxSeamFill, BsFillBagXFill } from "react-icons/bs";
import { TbReorder } from "react-icons/tb";
import { APP_URL } from "../../constants";
import Actions from "../../components/Common/Actions";
import DeleteModal from "../../components/Common/DeleteModal";
import {
  useFetchAllProductsQuery,
  useDeleteProductMutation,
} from "../../api/productApi";

const itemNo = 10; // Items per page

const Warehouse = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // RTK Query fetch
  const { data, isLoading } = useFetchAllProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();

  const products = Array.isArray(data?.products) ? data.products : [];

  // Calculate totals
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const inactiveProducts = totalProducts - activeProducts;

  // Paginate products
  const startIndex = (currentPage - 1) * itemNo;
  const paginatedProducts = products.slice(startIndex, startIndex + itemNo);

  const handlePageChange = (page) => setCurrentPage(page);

  const handleDelete = async () => {
    if (selectedProduct) {
      try {
        await deleteProduct(selectedProduct.id).unwrap();
        setModalVisible(false);
        setSelectedProduct(null);
        // No need to manually update products, RTK Query will refetch
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  if (isLoading) return <p>Loading products...</p>;
  if (!Array.isArray(products) || products.length === 0)
    return <p>No products available.</p>;

  return (
    <div className="container-xxl">
      <div className="row">
        {/* Card: Total Products */}
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body d-flex align-items-center justify-content-between">
              <div>
                <h4 className="card-title mb-2">Total Product Items</h4>
                <p className="text-muted fw-medium fs-22 mb-0">
                  {totalProducts} <span className="fs-12">(Items)</span>
                </p>
              </div>
              <div>
                <div className="avatar-md bg-primary bg-opacity-10 rounded">
                  <BsBoxSeamFill className="fs-32 text-primary avatar-title" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Card: In Store */}
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body d-flex align-items-center justify-content-between">
              <div>
                <h4 className="card-title mb-2">In Store</h4>
                <p className="text-muted fw-medium fs-22 mb-0">
                  {activeProducts} <span className="fs-12">(Items)</span>
                </p>
              </div>
              <div>
                <div className="avatar-md bg-primary bg-opacity-10 rounded">
                  <TbReorder className="fs-32 text-primary avatar-title" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Card: Inactive */}
        <div className="col-md-6 col-xl-3">
          <div className="card">
            <div className="card-body d-flex align-items-center justify-content-between">
              <div>
                <h4 className="card-title mb-2">Inactive Products</h4>
                <p className="text-muted fw-medium fs-22 mb-0">
                  {inactiveProducts} <span className="fs-12">(Items)</span>
                </p>
              </div>
              <div>
                <div className="avatar-md bg-primary bg-opacity-10 rounded">
                  <BsFillBagXFill className="fs-32 text-primary avatar-title" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Product Table */}
      <div className="row">
        <div className="col-xl-12">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <h4 className="card-title">All Warehouse List</h4>
            </div>
            <div>
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th style={{ width: "20px" }}>
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="customCheck1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="customCheck1"
                          ></label>
                        </div>
                      </th>
                      <th>Product Name</th>
                      <th>Price</th>
                      <th>SKU</th>
                      <th>Category</th>
                      <th>Rating</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedProducts.map((product) => {
                      let imageUrl = "";
                      try {
                        const images = JSON.parse(product.images);
                        imageUrl =
                          Array.isArray(images) && images[0] ? images[0] : "";
                      } catch (error) {
                        // eslint-disable-next-line
                      }
                      return (
                        <tr key={product.id}>
                          <td>
                            <div className="form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id={`customCheck-${product.id}`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`customCheck-${product.id}`}
                              >
                                &nbsp;
                              </label>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div className="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                                <img
                                  src={imageUrl}
                                  alt="Product"
                                  className="avatar-md"
                                />
                              </div>
                              <div>
                                <a
                                  href="#!"
                                  className="text-dark fw-medium fs-15"
                                >
                                  {product.name}
                                </a>
                              </div>
                            </div>
                          </td>
                          <td>Rs {product.price}</td>
                          <td>{product.sku}</td>
                          <td>{product.categoryId}</td>
                          <td>
                            <span className="badge p-1 bg-light text-dark fs-12 me-1">
                              <i className="bx bxs-star align-text-top fs-14 text-warning me-1"></i>
                              4.5
                            </span>
                            55 Reviews
                          </td>
                          <td>
                            {product.isActive ? (
                              <span className="badge bg-success">Active</span>
                            ) : (
                              <span className="badge bg-danger">Inactive</span>
                            )}
                          </td>
                          <td>
                            {/* Replace with your Actions component or simple buttons */}
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => {
                                setSelectedProduct(product);
                                setModalVisible(true);
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <Navigation
              totalItems={totalProducts}
              itemNo={itemNo}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
        <DeleteModal
          onConfirm={handleDelete}
          onCancel={() => setModalVisible(false)}
          isVisible={modalVisible}
          item={selectedProduct}
          itemType="product"
        />
      </div>
    </div>
  );
};

export default Warehouse;
