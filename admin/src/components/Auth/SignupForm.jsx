import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert } from "react-bootstrap";
import LoadingIndicator from "../Common/LoadingIndicator"; // Adjust path as needed
import { useRegisterMutation } from "../../api/authApi"; // Import the register mutation
import "./style.css";

const SignUpForm = ({ toggleForms }) => {
  const [signUpFormData, setSignUpFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [signUpError, setSignUpError] = useState("");
  const [signUpSuccess, setSignUpSuccess] = useState(false);
  const navigate = useNavigate();
  const [register, { isLoading: isSubmitting }] = useRegisterMutation(); // Use the register mutation hook

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSignUpFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    const errors = {};
    if (!signUpFormData.name) errors.name = "Name is required";
    if (!signUpFormData.email) errors.email = "Email is required";
    if (!signUpFormData.password) errors.password = "Password is required";
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setSignUpError("Please fill in all required fields!");
      return;
    }

    // Clear any previous errors
    setFormErrors({});
    setSignUpError("");
    setSignUpSuccess(false);

    try {
      const response = await register(signUpFormData).unwrap(); // Call the register mutation
      if (response.success) {
        // Successfully registered
        setSignUpSuccess(true);
        setTimeout(() => {
          toggleForms(); // Switch to login form after successful registration
        }, 2000); // Delay to show success message
      } else {
        setSignUpError(
          response.message || "Registration failed. Please try again."
        );
      }
    } catch (error) {
      setSignUpError(
        error?.data?.message ||
          "An error occurred during registration. Please try again."
      );
    }
  };

  return (
    <div className="form-container sign-up">
      <form onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        <div className="social-icons">
          <a href="#" className="icon">
            <i className="fa-brands fa-google-plus-g"></i>
          </a>
          <a href="#" className="icon">
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" className="icon">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="#" className="icon">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
        </div>
        <span>or use your email for registration</span>
        {signUpError && (
          <Alert variant="danger" className="text-center">
            {signUpError}
          </Alert>
        )}
        {signUpSuccess && (
          <Alert variant="success" className="text-center">
            Successfully registered! Redirecting to login...
          </Alert>
        )}
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={signUpFormData.name}
          onChange={handleInputChange}
          disabled={isSubmitting}
        />
        {formErrors.name && (
          <small className="text-danger">{formErrors.name}</small>
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={signUpFormData.email}
          onChange={handleInputChange}
          disabled={isSubmitting}
        />
        {formErrors.email && (
          <small className="text-danger">{formErrors.email}</small>
        )}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={signUpFormData.password}
          onChange={handleInputChange}
          disabled={isSubmitting}
        />
        {formErrors.password && (
          <small className="text-danger">{formErrors.password}</small>
        )}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <LoadingIndicator /> : "Sign Up"}
        </button>
      </form>
      <div className="toggle-panel">
        <h1>Welcome Back!</h1>
        <p>Enter your personal details to use all of the site's features</p>
        <button className="hidden" onClick={toggleForms}>
          Sign In
        </button>
      </div>
    </div>
  );
};

export default SignUpForm;
