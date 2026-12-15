import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import OperationalProducts from "../pages/OperationalProducts";
import CustomerProducts from "./CustomerProducts";

export default function Dashboard() {
  const { hasRole, hasPermission } = useAuth();

  if (hasRole("CUSTOMER")) {
    return hasPermission("product.customer")
      ? <CustomerProducts />
      : <Navigate to="/403" replace />;
  }

  return hasPermission("product.read")
    ? <OperationalProducts />
    : <Navigate to="/403" replace />;
}