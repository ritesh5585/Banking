import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute() {
  // Abhi ke liye localStorage se check; baad me auth context se badal dena
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" replace />;

  return <Outlet />;
}
