// src/components/AdminRoute.jsx
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function AdminRoute() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // Check if user is authenticated AND their role is 'admin'
  return isAuthenticated && user?.role === "admin" ? (
    <Outlet />
  ) : (
    <Navigate to="/" />
  );
}

export default AdminRoute;
