import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";

import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";
import ServiceUnavailable from "./pages/ServiceUnavailable";
import InternalServerError from "./pages/InternalServerError";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ProtectedRoute from "./context/ProtectedRoute";
import PermissionRoute from "./context/PermissionRoute";
import RootRedirect from "./components/common/RootRedirect";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root */}
        <Route path="/" element={<RootRedirect />} />

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route element={<PermissionRoute permission="inventory.read" />}>
              <Route path="/inventory" element={<Inventory />} />
            </Route>
            <Route element={<PermissionRoute permission="stock.history.read" />}>
              <Route path="/stock-movement" element={<StockMovements />} />
            </Route>

            <Route path="/bookings" element={<Booking />} />

            {/* User Management */}
            <Route element={<PermissionRoute permission="user.read" />}>
              <Route path="/users" element={<Users />} />
            </Route>
            <Route element={<PermissionRoute permission="role.read" />}>
              <Route path="/roles" element={<Roles />} />
            </Route>
            <Route element={<PermissionRoute permission="permission.read" />}>
              <Route path="/permissions" element={<Permissions />} />
            </Route>
            <Route element={<PermissionRoute permission="permission.manage" />}>
              <Route path="/role-permissions" element={<RolePermissions />} />
            </Route>
            <Route element={<PermissionRoute permission="auditlog.read" />}>
              <Route path="/audit-trail" element={<AuditTrails />} />
            </Route>
            <Route element={<PermissionRoute permission="settings.manage" />}>
              <Route path="/settings" element={<Settings />} />
            </Route>
            
            <Route path="/profile" element={<Profile />} />
            

          </Route>

        </Route>

        {/* Standalone Error Pages */}
        <Route path="/403" element={<Forbidden />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="/500" element={<InternalServerError />} />
        <Route path="/503" element={<ServiceUnavailable />} />

        {/* Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter >
  );
}