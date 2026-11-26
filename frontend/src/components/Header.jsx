import { ChevronDown, LogOut, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Header({ onMenuClick }) {
  const { user, roles, logout } = useAuth();
  const roleName = roles[0]?.name ?? "User";

  return (
    <header className="flex h-20 shrink-0 items-center justify-between border-b border-[#2a2a2a] bg-[#0b0b0c] px-4 sm:px-6">

      {/* Hamburger - mobile */}
      <button
        type="button"
        onClick={onMenuClick}
        className="flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={22} />
      </button>

      {/* User */}
      <div className="ml-auto flex items-center gap-4">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5b4618] text-sm font-semibold text-white">
          {user?.full_name?.charAt(0).toUpperCase() ?? "U"}
        </div>

        {/* Desktop user info */}
        <div className="hidden leading-tight sm:block">
          <p className="text-sm font-semibold text-white">
            {user?.full_name ?? user?.username ?? "User"}
          </p>

          <p className="text-xs text-slate-400">
            <b>{roleName}</b>
          </p>
        </div>

        <button
          type="button"
          className="hidden text-slate-400 transition hover:text-white sm:block"
        >
          <ChevronDown size={18} />
        </button>

        <div className="hidden h-8 w-px bg-[#2a2a2a] sm:block" />

        <button
          type="button"
          onClick={logout}
          className="hidden items-center gap-2 text-sm text-slate-400 transition hover:text-white sm:flex"
        >
          <LogOut size={17} />
          <span>Sign Out</span>
        </button>
      </div>
    </header>
  );
}