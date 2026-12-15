import { useEffect, useState } from "react";
import { LayoutDashboard, Package, Boxes, ArrowLeftRight, CalendarDays, Users, UserRound, Shield, ShieldCheck, KeyRound, FileText, Settings, X, ChevronDown } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import logo from "../assets/stockguard-logo.svg";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ isOpen = false, onClose }) {
  const location = useLocation();
  const { hasRole, hasPermission } = useAuth();
  const isSuperadmin = hasRole("SUPERADMIN")
  const isAdmin = hasRole("ADMIN")

  const canViewUsers =
    (isAdmin || isSuperadmin) && hasPermission("user.read");

  const canViewRoles =
    isSuperadmin && hasPermission("role.read");

  const canViewPermissions =
    isSuperadmin && hasPermission("permission.read");

  const canManageRolePermissions =
    isSuperadmin && hasPermission("role.manage");

  const accessPaths = [
    "/users",
    "/roles",
    "/permissions",
    "/role-permissions",
  ];

  const isAccessActive = accessPaths.some((path) =>
    location.pathname.startsWith(path)
  );

  const [accessOpen, setAccessOpen] = useState(isAccessActive);

  useEffect(() => {
    if (isAccessActive) {
      setAccessOpen(true);
    }
  }, [isAccessActive]);

  const menuItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      permission: ["dashboard.customer", "dashboard.read"],
      anyPermission: true,
    },
    {
      label: "Products",
      path: "/products",
      icon: Package,
      permission: ["product.customer", "product.read"],
      anyPermission: true,
    },
    {
      label: "Inventory",
      path: "/inventory",
      icon: Boxes,
      permission: ["inventory.read"],
    },
    {
      label: "Stock Movement",
      path: "/stock-movement",
      icon: ArrowLeftRight,
      permission: ["stock.history.read"],
    },
    {
      label: "Booking",
      path: "/bookings",
      icon: CalendarDays,
      permission: ["booking.read"],
    },
  ];

  const accessItems = [
    ...(canViewUsers
      ? [{
        label: "Users",
        path: "/users",
        icon: UserRound,
      }]
      : []),

    ...(canViewRoles
      ? [{
        label: "Roles",
        path: "/roles",
        icon: Shield,
      }]
      : []),

    ...(canViewPermissions
      ? [{
        label: "Permissions",
        path: "/permissions",
        icon: KeyRound,
      }]
      : []),

    ...(canManageRolePermissions
      ? [{
        label: "Role Permissions",
        path: "/role-permissions",
        icon: ShieldCheck,
      }]
      : []),
  ];

  const visibleMenuItems = menuItems.filter((item) =>
    item.anyPermission
      ? item.permission.some(hasPermission)
      : item.permission.every(hasPermission)
  );

  const visibleAccessItems = accessItems;
  const showAccessMenu = visibleAccessItems.length > 0;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-screen w-[280px] shrink-0 flex-col
          overflow-hidden border-r border-[#292929]
          bg-[#0b0b0c] text-white
          transition-transform duration-300
          lg:static lg:z-auto lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center border-b border-[#292929] px-6">
          <img
            src={logo}
            alt="StockGuard"
            className="h-11 w-auto"
          />

          <div className="leading-tight">
            <p className="text-lg font-bold text-white">
              <span className="text-[#d9a928]">Stock</span>
              <span className="text-white">Guard</span>
            </p>

            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              Inventory System
            </p>
          </div>

          {/* Close button - mobile */}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="relative z-10 flex flex-1 flex-col gap-2 px-4 py-6">
          {/* Main Menu */}
          {visibleMenuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  flex items-center gap-3 rounded-lg px-4 py-3
                  text-sm font-medium transition
                  ${isActive
                    ? "bg-[#5b4618] text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }
                  `
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          {/* Users & Access */}
          {showAccessMenu && (
            <div>
              <button
                type="button"
                onClick={() => setAccessOpen((prev) => !prev)}
                className={`
                flex w-full items-center gap-3 rounded-lg px-4 py-3
                text-sm font-medium transition
                ${isAccessActive
                    ? "text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }
              `}
              >
                <Users size={19} />

                <span className="flex-1 text-left">
                  Users & Access
                </span>

                <ChevronDown
                  size={17}
                  className={`transition-transform duration-200 ${accessOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {/* Access Submenu */}
              {accessOpen && (
                <div className="mt-1 ml-4 space-y-1 border-l border-[#292929] pl-3">
                  {visibleAccessItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `
                        flex items-center gap-3 rounded-lg px-3 py-2.5
                        text-sm transition
                        ${isActive
                            ? "bg-[#5b4618] text-white"
                            : "text-slate-500 hover:bg-white/5 hover:text-slate-200"
                          }
                        `
                        }
                      >
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Audit Trail */}
          {hasPermission("auditlog.read") && (
            <NavLink
              to="/audit-trail"
              onClick={onClose}
              className={({ isActive }) =>
                `
              flex items-center gap-3 rounded-lg px-4 py-3
              text-sm font-medium transition
              ${isActive
                  ? "bg-[#5b4618] text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
                }
              `
              }
            >
              <FileText size={19} />
              <span>Audit Trail</span>
            </NavLink>
          )}

          {/* Settings */}
          {isSuperadmin && (
            <NavLink
              to="/settings"
              onClick={onClose}
              className={({ isActive }) =>
                `
              flex items-center gap-3 rounded-lg px-4 py-3
              text-sm font-medium transition
              ${isActive
                  ? "bg-[#5b4618] text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
                }
              `
              }
            >
              <Settings size={19} />
              <span>Settings</span>
            </NavLink>
          )}
        </nav>

        {/* Watermark */}
        <div className="pointer-events-none absolute bottom-[-20px] left-[-30px] select-none opacity-[0.025]">
          <img
            src={logo}
            alt=""
            className="w-64"
          />
        </div>
      </aside>
    </>
  );
}