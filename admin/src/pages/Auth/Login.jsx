import React, { useState, useContext } from "react";
import { useLoginMutation } from "../../api/authApi";
import { AuthContext } from "../../context/Socket/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { toast } from "react-toastify";
import LoadingIndicator from "../../components/Common/LoadingIndicator.";
import img from "../../assets/images/small/img-10.jpg";
import logo from "../../assets/images/logo-dark.png";

const Login = () => {
  const [loginFormData, setLoginFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [formErrors, setFormErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);
  const { login } = useContext(AuthContext);
  const [loginMutation, { isLoading: isSubmitting }] = useLoginMutation();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!loginFormData.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(loginFormData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!loginFormData.password) {
      errors.password = "Password is required";
    } else if (loginFormData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setLoginError("Please fill in all required fields correctly.");
      return;
    }

    // Clear previous errors
    setFormErrors({});
    setLoginError("");
    setLoginSuccess(false);

    try {
      const response = await loginMutation({
        email: loginFormData.email,
        password: loginFormData.password,
      }).unwrap();

      if (response.success) {
        // Store token and rememberMe preference
        login(response.token);
        if (loginFormData.rememberMe) {
          localStorage.setItem("rememberMe", "true");
          localStorage.setItem("email", loginFormData.email);
        } else {
          localStorage.removeItem("rememberMe");
          localStorage.removeItem("email");
        }

        toast.success("Successfully signed in!");
        setLoginSuccess(true);
        setTimeout(() => navigate("/"), 1000); // Redirect to dashboard after 1s
      } else {
        setLoginError(response.message || "Login failed. Please try again.");
        toast.error(response.message || "Login failed. Please try again.");
      }
    } catch (error) {
      const errorMessage =
        error?.data?.message ||
        "An error occurred during login. Please try again.";
      setLoginError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="d-flex flex-column h-100 p-3">
      <div className="d-flex flex-column flex-grow-1">
        <div className="row h-100">
          <div className="col-xxl-7">
            <div className="row justify-content-center h-100">
              <div className="col-lg-6 py-lg-5">
                <div className="d-flex flex-column h-100 justify-content-center">
                  <div className="text-center mb-4">
                    <img src={logo} alt="logo" height="40" />
                  </div>
                  <h2 className="fw-bold fs-24">Sign In</h2>
                  <p className="text-muted mt-1 mb-4">
                    Enter your email address and password to access the admin
                    panel. Only Admins and Users with permissions are allowed.
                  </p>
                  {loginError && (
                    <Alert variant="danger" className="text-center">
                      {loginError}
                    </Alert>
                  )}
                  {loginSuccess && (
                    <Alert variant="success" className="text-center">
                      Successfully signed in! Redirecting...
                    </Alert>
                  )}
                  <div className="mb-5">
                    <form
                      onSubmit={handleSubmit}
                      className="authentication-form"
                    >
                      <div className="mb-3">
                        <label className="form-label" htmlFor="email">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control"
                          placeholder="Enter your email"
                          value={loginFormData.email}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                        />
                        {formErrors.email && (
                          <small className="text-danger">
                            {formErrors.email}
                          </small>
                        )}
                      </div>
                      <div className="mb-3">
                        <Link
                          to="/auth/password-reset"
                          className="float-end text-muted text-decoration-underline ms-1"
                        >
                          Reset password
                        </Link>
                        <label className="form-label" htmlFor="password">
                          Password
                        </label>
                        <input
                          type="password"
                          id="password"
                          name="password"
                          className="form-control"
                          placeholder="Enter your password"
                          value={loginFormData.password}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                        />
                        {formErrors.password && (
                          <small className="text-danger">
                            {formErrors.password}
                          </small>
                        )}
                      </div>
                      <div className="mb-3">
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="checkbox-signin"
                            name="rememberMe"
                            checked={loginFormData.rememberMe}
                            onChange={handleInputChange}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="checkbox-signin"
                          >
                            Remember me
                          </label>
                        </div>
                      </div>
                      <div className="mb-1 text-center d-grid">
                        <button
                          className="btn btn-primary"
                          type="submit"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? <LoadingIndicator /> : "Sign In"}
                        </button>
                      </div>
                    </form>
                  </div>
                  <div className="text-center">
                    <p className="text-muted">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-primary">
                        Sign Up
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-5 d-none d-xxl-flex">
            <div className="card h-100 mb-0 overflow-hidden">
              <div className="d-flex flex-column h-100">
                <img
                  src={img}
                  alt="background"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
