import React, { useState } from "react";
import { useCreateAttributeMutation } from "../../api/attributesApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AttributesAdd = () => {
  const [formData, setFormData] = useState({
    variant: "",
    value: "",
    id: "",
    option: "Dropdown",
    published: false,
  });
  const [errors, setErrors] = useState({});
  const [createAttribute, { isLoading }] = useCreateAttributeMutation();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for the field being edited
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.variant.trim())
      newErrors.variant = "Attribute Variant is required";
    if (!formData.value.trim()) newErrors.value = "Attribute Value is required";
    if (!formData.id) newErrors.id = "Attribute ID is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fill all required fields");
      return;
    }

    try {
      await createAttribute(formData).unwrap();
      toast.success("Attribute created successfully!");
      navigate("/attributes"); // Redirect to attributes list
    } catch (err) {
      console.error("Error creating attribute:", err);
      toast.error(err.data?.message || "Failed to create attribute");
    }
  };

  return (
    <div className="container-xxl">
      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Add Attribute</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="variant" className="form-label text-dark">
                        Attribute Variant
                      </label>
                      <input
                        type="text"
                        id="variant"
                        name="variant"
                        className={`form-control ${
                          errors.variant ? "is-invalid" : ""
                        }`}
                        placeholder="Enter Name"
                        value={formData.variant}
                        onChange={handleChange}
                      />
                      {errors.variant && (
                        <div className="invalid-feedback">{errors.variant}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="value" className="form-label text-dark">
                        Attribute Value
                      </label>
                      <input
                        type="text"
                        id="value"
                        name="value"
                        className={`form-control ${
                          errors.value ? "is-invalid" : ""
                        }`}
                        placeholder="Enter Value"
                        value={formData.value}
                        onChange={handleChange}
                      />
                      {errors.value && (
                        <div className="invalid-feedback">{errors.value}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="id" className="form-label text-dark">
                        Attribute ID
                      </label>
                      <input
                        type="text"
                        id="id"
                        name="id"
                        className={`form-control ${
                          errors.id ? "is-invalid" : ""
                        }`}
                        placeholder="Enter ID"
                        value={formData.id}
                        onChange={handleChange}
                      />
                      {errors.id && (
                        <div className="invalid-feedback">{errors.id}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="option" className="form-label text-dark">
                        Option
                      </label>
                      <select
                        id="option"
                        name="option"
                        className="form-control"
                        value={formData.option}
                        onChange={handleChange}
                      >
                        <option value="Dropdown">Dropdown</option>
                        <option value="Radio">Radio</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label text-dark">Published</label>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="published"
                          name="published"
                          checked={formData.published}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              published: e.target.checked,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-footer border-top">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Saving..." : "Save Change"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-light ms-2"
                    onClick={() => navigate("/attributes")}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttributesAdd;
