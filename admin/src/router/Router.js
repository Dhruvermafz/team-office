import React from "react";
import { Route, Routes } from "react-router-dom";
import { masterRoutes } from "./Routes";

const Router = () => {
  const renderRoutes = (routes) =>
    routes
      .filter(({ path, element }) => path && element) // Ensure path and element are valid
      .map(({ path, element }, index) => (
        <Route key={index} path={path} element={element} /> // Use element directly
      ));

  // Flatten routes with submenu
  const flattenedRoutes = masterRoutes.flatMap((route) =>
    route.submenu ? route.submenu : route
  );

  return <Routes>{renderRoutes(flattenedRoutes)}</Routes>;
};

export default Router;
