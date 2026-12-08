import { useAuth } from "../context/AuthContext";
import OperationalDashboard from "./OperationalDashboard";
import CustomerDashboard from "./CustomerDashboard";

export default function Dashboard() {
  const { hasRole, roles } = useAuth();

  if (hasRole("CUSTOMER")) {
    return <CustomerDashboard />;
  }

  return <OperationalDashboard />;
}