import React, { useContext, useState, useEffect } from "react";
import "./headerN.css";
import logo from "../../assets/images/Logo.png";
import { AuthContext } from "../../context/Socket/AuthContext";
import avatar from "../../assets/images/avatar.jpg";
import CartIcon from "../Common/CartIcon";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchCategories } from "../../containers/Category/actions";
import axios from "axios";
import { API_URL } from "../../constants";
import SearchBar from "./SearchBar";
import HeaderTop from "../HomePage/HeaderTop";

const NavbarN = () => {
  const { isAuthenticated, logout, user } = useContext(AuthContext);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [categories, setCategories] = useState([]);
  const [cartItems, setCartItems] = useState(0);
  const [wishlistItems, setWishlistItems] = useState(0);
  const dispatch = useDispatch();
  const token = localStorage.getItem("token");

  const handleSearchToggle = () => {
    setIsSearchVisible((prev) => !prev);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categories = await dispatch(fetchCategories());
        setCategories(categories || []);
      } catch (error) {
        console.error("Error loading categories:", error);
      }
    };
    loadCategories();
  }, [dispatch]);

  useEffect(() => {
    const fetchCartItemsCount = async () => {
      try {
        const response = await axios.get(`${API_URL}/cart`, {
          headers: { Authorization: `${token}` },
        });
        const count = response.data?.carts?.[0]?.items?.length ?? 0;
        setCartItems(count);
      } catch (error) {
        console.error("Error fetching cart items:", error);
        setCartItems(0);
      }
    };

    const fetchWishlistItemsCount = async () => {
      try {
        const response = await axios.get(`${API_URL}/wishlist`, {
          headers: { Authorization: `${token}` },
        });
        const count = response.data?.products?.length ?? 0;
        setWishlistItems(count);
      } catch (error) {
        console.error("Error fetching wishlist items:", error);
        setWishlistItems(0);
      }
    };

    if (isAuthenticated && token) {
      fetchCartItemsCount();
      fetchWishlistItemsCount();
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSearchVisible(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header sticky-top">
      <HeaderTop />
      <div className="container-fluid">
        <div className="header-main">
          <div className="container d-flex align-items-center justify-content-between py-2">
            {/* Logo */}
            <Link to="/" onClick={handleScrollTop} className="logo-link">
              <img src={logo} alt="Brand Logo" className="brand-logo" />
            </Link>

            {/* Search Bar (Hidden on mobile by default) */}
            <div className="search-container d-none d-lg-block">
              <SearchBar isVisible={isSearchVisible} />
            </div>

            {/* Mobile Search Toggle and Icons */}
            <div className="header-icons d-flex align-items-center">
              <button
                className="search-toggle d-lg-none btn btn-link"
                onClick={handleSearchToggle}
                aria-label="Toggle search"
              >
                <i className="fa-solid fa-search"></i>
              </button>

              {isAuthenticated ? (
                <div className="user-actions d-flex align-items-center">
                  {/* User Dropdown */}
                  <div className="dropdown me-3">
                    <button
                      className="btn dropdown-toggle"
                      type="button"
                      id="userDropdown"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img
                        className="rounded-circle"
                        width="32"
                        height="32"
                        src={avatar}
                        alt="User Avatar"
                      />
                    </button>
                    <ul
                      className="dropdown-menu dropdown-menu-end"
                      aria-labelledby="userDropdown"
                    >
                      <li>
                        <h6 className="dropdown-header">
                          Welcome, {user?.name || "User"}!
                        </h6>
                      </li>
                      <li>
                        <Link className="dropdown-item" to={`/u/${user?.id}`}>
                          <i className="bx bx-user-circle me-1"></i> Profile
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item"
                          to={`/u/${user?.id}/orders`}
                        >
                          <i className="bx bx-message-dots me-1"></i> Your
                          Orders
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/pricing">
                          <i className="bx bx-wallet me-1"></i> Pricing
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/faqs">
                          <i className="bx bx-help-circle me-1"></i> Help
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/settings">
                          <i className="bx bx-lock me-1"></i> Settings
                        </Link>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <button
                          className="dropdown-item text-danger"
                          onClick={logout}
                        >
                          <i className="bx bx-log-out me-1"></i> Logout
                        </button>
                      </li>
                    </ul>
                  </div>

                  {/* Wishlist */}
                  <Link
                    to={`/u/${user?.id}/wishlist`}
                    className="icon-link me-3 position-relative"
                  >
                    <i className="fa-solid fa-heart fs-5"></i>
                    {wishlistItems > 0 && (
                      <span className="badge bg-danger rounded-circle">
                        {wishlistItems}
                      </span>
                    )}
                  </Link>

                  {/* Cart */}
                  <Link to="/cart" className="icon-link position-relative">
                    <CartIcon cartItems={cartItems} />
                    {cartItems > 0 && (
                      <span className="badge bg-danger rounded-circle">
                        {cartItems}
                      </span>
                    )}
                  </Link>
                </div>
              ) : (
                <div className="auth-links">
                  <Link to="/signin" className="me-3">
                    Sign In
                  </Link>
                  <Link to="/signup" className="btn btn-primary btn-sm">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div
            className={`mobile-search d-lg-none ${
              isSearchVisible ? "show" : ""
            }`}
          >
            <SearchBar isVisible={isSearchVisible} />
          </div>
        </div>

        {/* Navigation */}
        <nav className="navbar navbar-expand-lg navbar-light">
          <div className="container-fluid">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link" to="/" onClick={handleScrollTop}>
                    Home
                  </Link>
                </li>
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    id="navbarDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Services
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="navbarDropdown"
                  >
                    {categories.map((category) => (
                      <li key={category.id}>
                        <Link
                          className="dropdown-item"
                          to={`/store?cate=${category.slug}`}
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/store">
                    Our Store
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/aboutus">
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default NavbarN;
