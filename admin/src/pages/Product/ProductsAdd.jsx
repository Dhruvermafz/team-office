import React, { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Dropzone from "dropzone";
import {
  useAddProductMutation,
  useUpdateProductMutation,
  useFetchProductByIdQuery,
} from "../../api/productApi";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const ProductsAdd = () => {
  const navigate = useNavigate();
  const { productId } = useParams();

  const token = useSelector((state) => state.auth.token);

  // Local state
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    subcategory: "",
    sku: "",
    slug: "",
    isActive: "",
    description: "",
    price: "",
    discount: "",
    tax: "",
  });
  const [subcategories, setSubcategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [error, setError] = useState(null);

  const dropzoneRef = useRef(null);

  // RTK Query hooks
  const [addProduct, { isLoading: isAdding }] = useAddProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const { data: productData } = useFetchProductByIdQuery(productId, {
    skip: !productId,
  });

  // Fetch categories
  useEffect(() => {
    axios
      .get(`${API_URL}/category`)
      .then((response) => setCategories(response.data.categories || []))
      .catch(() => setError("Failed to fetch categories."));
  }, []);

  // Fetch subcategories when category changes
  useEffect(() => {
    if (formData.category) {
      axios
        .get(`${API_URL}/subcategory?categoryId=${formData.category}`)
        .then((response) => setSubcategories(response.data || []))
        .catch(() => setError("Failed to fetch subcategories."));
    } else {
      setSubcategories([]);
    }
  }, [formData.category]);

  // Populate form for edit
  useEffect(() => {
    if (productData) {
      setFormData({
        name: productData.name || "",
        category: productData.category || "",
        subcategory: productData.subcategory || "",
        sku: productData.sku || "",
        slug: productData.slug || "",
        isActive: productData.isActive ? "true" : "false",
        description: productData.description || "",
        price: productData.price || "",
        discount: productData.discount || "",
        tax: productData.tax || "",
      });
      // If editing, map images to the form's image state (as preview URLs, not files)
      setUploadedImages(
        productData.images
          ? productData.images.map((img) => ({
              preview: img,
              file: null,
              new: false,
            }))
          : []
      );
    }
  }, [productData]);

  // Handle Dropzone
  const onImagesChange = useCallback((updateFn) => {
    setUploadedImages((prev) => updateFn(prev));
  }, []);

  useEffect(() => {
    if (dropzoneRef.current && !dropzoneRef.current.dropzone) {
      const dz = new Dropzone(dropzoneRef.current, {
        url: "#",
        autoProcessQueue: false,
        addRemoveLinks: true,
        acceptedFiles: "image/*",
        init() {
          this.on("addedfile", (file) => {
            const reader = new FileReader();
            reader.onload = (event) => {
              onImagesChange((prevImages) => [
                ...prevImages,
                { file, preview: event.target.result, new: true },
              ]);
            };
            reader.readAsDataURL(file);
          });

          this.on("removedfile", (file) => {
            onImagesChange((prevImages) =>
              prevImages.filter((img) => img.file !== file)
            );
          });
        },
      });
      dropzoneRef.current.dropzone = dz;
    }
    return () => {
      if (dropzoneRef.current && dropzoneRef.current.dropzone) {
        dropzoneRef.current.dropzone.destroy();
        dropzoneRef.current.dropzone = null;
      }
    };
  }, [onImagesChange]);

  // Form change handler
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
      ...(id === "category" ? { subcategory: "" } : {}),
    }));
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError(null);

    // Prepare FormData
    const formDataToSubmit = new FormData();
    formDataToSubmit.append("categoryId", formData.category);
    formDataToSubmit.append("subcategoryId", formData.subcategory);
    Object.keys(formData).forEach((key) => {
      formDataToSubmit.append(key, formData[key]);
    });
    // Only append new images as files
    uploadedImages
      .filter((img) => img.new && img.file)
      .forEach((img) => formDataToSubmit.append("images", img.file));

    try {
      if (productId) {
        await updateProduct({
          id: productId,
          formData: formDataToSubmit,
        }).unwrap();
      } else {
        await addProduct(formDataToSubmit).unwrap();
      }
      navigate("/");
    } catch (err) {
      setError("Failed to save product.");
    }
  };

  return (
    <div className="container-xxl">
      <div className="row">
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="col-xl-3 col-lg-4">
          <div className="card">
            <div className="card-body">
              <div className="mt-3">
                <h4>{formData.name || "Product Name"}</h4>
                <h5 className="text-dark fw-medium mt-3">Price:</h5>
                <h4 className="fw-semibold text-dark mt-2 d-flex align-items-center gap-2">
                  ${formData.price}{" "}
                  {formData.discount && (
                    <small className="text-muted">
                      ({formData.discount}% Off)
                    </small>
                  )}
                </h4>
              </div>
            </div>
            <div className="card-footer bg-light-subtle">
              <div className="row g-2">
                <div className="col-lg-6">
                  <button
                    onClick={handleSubmit}
                    className="btn btn-outline-secondary w-100"
                    disabled={isAdding || isUpdating}
                  >
                    {productId ? "Update Product" : "Create Product"}
                  </button>
                </div>
                <div className="col-lg-6">
                  <button
                    onClick={() => navigate("/")}
                    className="btn btn-primary w-100"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-9 col-lg-8">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Add Product Photo</h4>
            </div>
            <div className="card-body">
              <form className="dropzone" ref={dropzoneRef} id="imageDropzone">
                <div className="fallback">
                  <input name="file" type="file" multiple />
                </div>
                <div className="dz-message needsclick">
                  <i className="bx bx-cloud-upload fs-48 text-primary"></i>
                  <h3 className="mt-4">
                    Drop your images here, or{" "}
                    <span className="text-primary">click to browse</span>
                  </h3>
                  <span className="text-muted fs-13">
                    1600 x 1200 (4:3) recommended. PNG, JPG, and GIF files are
                    allowed.
                  </span>
                </div>
              </form>
              {/* Preview thumbnails */}
              <div className="row mt-3">
                {uploadedImages.map((img, idx) => (
                  <div className="col-auto" key={idx}>
                    <img
                      src={img.preview}
                      alt="Preview"
                      style={{
                        width: 80,
                        height: 80,
                        objectFit: "cover",
                        borderRadius: 8,
                        border: "1px solid #ddd",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info Form Section */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Product Information</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">
                        Product Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="form-control"
                        placeholder="Item Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <label htmlFor="category" className="form-label">
                      Product Category
                    </label>
                    <select
                      id="category"
                      className="form-control"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose a category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-4">
                    <label htmlFor="subcategory" className="form-label">
                      Subcategory
                    </label>
                    <select
                      id="subcategory"
                      className="form-control"
                      value={formData.subcategory}
                      onChange={handleChange}
                      disabled={!formData.category}
                    >
                      <option value="">Choose a subcategory</option>
                      {subcategories.map((subcategory) => (
                        <option key={subcategory.id} value={subcategory.id}>
                          {subcategory.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-lg-4">
                    <div className="mb-3">
                      <label htmlFor="sku" className="form-label">
                        SKU
                      </label>
                      <input
                        type="text"
                        id="sku"
                        className="form-control"
                        placeholder="SKU"
                        value={formData.sku}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <label htmlFor="isActive" className="form-label">
                      Is Active
                    </label>
                    <select
                      id="isActive"
                      className="form-control"
                      value={formData.isActive}
                      onChange={handleChange}
                    >
                      <option value="">Choose an option</option>
                      <option value="true">True</option>
                      <option value="false">False</option>
                    </select>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="mb-3">
                      <label htmlFor="slug" className="form-label">
                        Slug
                      </label>
                      <textarea
                        id="slug"
                        className="form-control bg-light-subtle"
                        rows="2"
                        placeholder="Product Slug"
                        value={formData.slug}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="mb-3">
                      <label htmlFor="description" className="form-label">
                        Description
                      </label>
                      <textarea
                        id="description"
                        className="form-control bg-light-subtle"
                        rows="7"
                        placeholder="Product description"
                        value={formData.description}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>
                </div>
                {/* Pricing Details */}
                <div className="row">
                  <div className="col-lg-4">
                    <label htmlFor="price" className="form-label">
                      Price
                    </label>
                    <input
                      type="number"
                      id="price"
                      className="form-control"
                      placeholder="0"
                      value={formData.price}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-lg-4">
                    <label htmlFor="discount" className="form-label">
                      Discount
                    </label>
                    <input
                      type="number"
                      id="discount"
                      className="form-control"
                      placeholder="0"
                      value={formData.discount}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-lg-4">
                    <label htmlFor="tax" className="form-label">
                      Tax
                    </label>
                    <input
                      type="number"
                      id="tax"
                      className="form-control"
                      placeholder="0"
                      value={formData.tax}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="p-3 bg-light mb-3 rounded mt-3">
                  <div className="row justify-content-end g-2">
                    <div className="col-lg-2">
                      <button
                        type="submit"
                        className="btn btn-outline-secondary w-100"
                        disabled={isAdding || isUpdating}
                      >
                        {productId ? "Update Product" : "Create Product"}
                      </button>
                    </div>
                    <div className="col-lg-2">
                      <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="btn btn-primary w-100"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsAdd;
