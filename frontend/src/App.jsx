import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import NotFound from "./pages/NotFound"
import Forbidden from "./pages/Forbidden";
import ServiceUnavailable from "./pages/ServiceUnavailable";
import InternalServerError from "./pages/InternalServerError";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ProtectedRoute from "./context/ProtectedRoute";
import Products from "./pages/Products";
import Inventory from "./pages/Inventory";
import StockMovements from "./pages/StockMovements";
import Booking from "./pages/Bookings";
import AuditTrails from "./pages/AuditTrails";
import Users from "./pages/Users";
import Roles from "./pages/Roles";
import Permissions from "./pages/Permissions";
import RolePermissions from "./pages/RolePermissions";
import Settings from "./pages/Settings";

function Placeholder({ title }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-white">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">
        Page content will be implemented later.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/stock-movement" element={<StockMovements />} />
            <Route path="/bookings" element={<Booking />} />
            <Route path="/users" element={<Users />} />
            <Route path="/roles" element={<Roles />} />
            <Route path="/permissions" element={<Permissions />} />
            <Route path="/role-permissions" element={<RolePermissions />} />
            <Route path="/audit-trail" element={<AuditTrails />} />
            <Route path="/settings" element={<Settings />} />

          </Route>
            
          {/* Error pages — WITHOUT AppLayout */}
          <Route path="/403" element={<Forbidden />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/503" element={<ServiceUnavailable />} />
          <Route path="/500" element={<InternalServerError />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}