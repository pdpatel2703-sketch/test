import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const isLoggedIn =
    localStorage.getItem("username") && localStorage.getItem("empId");

  // ❌ Not logged in → redirect to login
  if (!isLoggedIn) {
    return <Navigate to="/ULogin" replace />;
  }

  // ✅ Logged in → allow page
  return children;
}
