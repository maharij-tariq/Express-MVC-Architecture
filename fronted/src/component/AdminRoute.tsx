import { Navigate, Outlet } from "react-router";

export function AdminRoute() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("userRole");
   console.log("Admin Token:", token);
  console.log("Admin Role:", role);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}