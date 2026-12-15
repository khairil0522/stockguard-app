import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import OperationalDashboard from "./OperationalDashboard";
import CustomerDashboard from "./CustomerDashboard";

export default function Dashboard() {
  const { hasRole, hasPermission } = useAuth();

  if (hasRole("CUSTOMER")) {
    return hasPermission("dashboard.customer")
      ? <CustomerDashboard />
      : <Navigate to="/403" replace />;
  }

  return hasPermission("dashboard.read")
    ? <OperationalDashboard />
    : <Navigate to="/403" replace />;
}