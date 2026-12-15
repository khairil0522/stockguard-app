import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function PermissionRoute({ permission }) {
  const { hasPermission, loading } = useAuth();

  if (loading) {
    return <div className="p-6 text-slate-400">Loading...</div>;
  }

  if (!hasPermission(permission)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
}