import React, { useContext } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/images/logo/multi_color.png";
import { AuthContext } from "../../context/Socket/AuthContext";
import { masterRoutes } from "../../router/Routes";
import { getLink, isRouteValid, isSubmenuActive } from "../../utils/navUtils";

const MainNav = () => {
  const location = useLocation();
  // Remove: const { user } = useContext(AuthContext);
  const sidebarRoutes = masterRoutes.filter((route) => route.isSidebarActive);

  // Update calls to isRouteValid and isSubmenuActive
  return (
    <div className="main-nav sidebar-open">
      <div className="logo-box">
        <Link to="/" className="logo-dark">
          <img src={logo} className="logo-sm" alt="Small Logo" />
          <img src={logo} className="logo-lg" alt="Large Logo" />
        </Link>
        <Link to="/" className="logo-light">
          <img src={logo} className="logo-sm" alt="Small Logo" />
          <img src={logo} className="logo-lg" alt="Large Logo" />
        </Link>
      </div>
      <div className="scrollbar" data-simplebar>
        <ul className="navbar-nav" id="navbar-nav">
          {sidebarRoutes.map((route, index) => (
            <React.Fragment key={index}>
              {route.submenu ? (
                <li
                  className={`nav-item ${
                    isSubmenuActive(route.submenu, location) ? "active" : ""
                  }`}
                >
                  <a
                    className="nav-link menu-arrow"
                    href={`#sidebar${route.name}`}
                    data-bs-toggle="collapse"
                    aria-expanded={isSubmenuActive(route.submenu, location)}
                  >
                    <span className="nav-icon">{route.icon}</span>
                    <span className="nav-text">{route.name}</span>
                  </a>
                  <div
                    className={`collapse ${
                      isSubmenuActive(route.submenu, location) ? "show" : ""
                    }`}
                    id={`sidebar${route.name}`}
                  >
                    <ul className="nav sub-navbar-nav">
                      {route.submenu.map((subitem, idx) => (
                        <li className="sub-nav-item" key={idx}>
                          <NavLink
                            className="sub-nav-link"
                            to={getLink(subitem)}
                          >
                            {subitem.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li className="nav-item">
                  <NavLink className="nav-link" to={route.path}>
                    <span className="nav-icon">{route.icon}</span>
                    <span className="nav-text">{route.name}</span>
                  </NavLink>
                </li>
              )}
            </React.Fragment>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MainNav;
