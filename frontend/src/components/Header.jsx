
import { useState, useRef, useEffect } from "react";
import { ChevronDown, LogOut, Menu, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import avatar1 from "../assets/avatars/avatar-1.png";
import avatar2 from "../assets/avatars/avatar-2.png";
import avatar3 from "../assets/avatars/avatar-3.png";
import avatar4 from "../assets/avatars/avatar-4.png";

const avatarMap = {
  "avatar-1": avatar1,
  "avatar-2": avatar2,
  "avatar-3": avatar3,
  "avatar-4": avatar4,
};

export default function Header({ onMenuClick }) {
  const { user, roles, logout } = useAuth();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const roleName = roles[0]?.name ?? "User";
  const fullName = user?.full_name ?? user?.username ?? "User";
  const username = user?.username ?? "";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleProfile = () => {
    setProfileOpen(false);
    navigate("/profile");
  };

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
  };

  return (
    <header className="relative z-30 flex h-20 shrink-0 items-center justify-between border-b border-[#2a2a2a] bg-[#0b0b0c] px-4 sm:px-6">

      <button
        type="button"
        onClick={onMenuClick}
        className="flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={22} />
      </button>

      <div className="relative ml-auto" ref={profileRef}>
        <button
          type="button"
          onClick={() => setProfileOpen((prev) => !prev)}
          aria-expanded={profileOpen}
          aria-haspopup="true"
          aria-label="Open user profile menu"
          className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-white/5"
        >
          <span className="hidden text-right sm:block">
            <span className="block text-sm font-semibold text-white">
              {fullName}
            </span>
            <span className="block text-xs text-slate-400">
              {roleName}
            </span>
          </span>

          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold text-white"
            style={{
              backgroundColor: user?.avatar_color || "#5b4618",
            }}
          >
            {avatarMap[user?.avatar_key] ? (
              <img
                src={avatarMap[user.avatar_key]}
                alt="User Avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              fullName.charAt(0).toUpperCase()
            )}
          </span>

          <ChevronDown
            size={16}
            className={`hidden text-slate-400 transition sm:block ${profileOpen ? "rotate-180" : ""
              }`}
          />
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-white/10 bg-[#151617] p-3 shadow-2xl">

            <div className="flex items-center gap-3 px-2 py-2">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold text-white"
                style={{
                  backgroundColor: user?.avatar_color || "#5b4618",
                }}
              >
                {avatarMap[user?.avatar_key] ? (
                  <img
                    src={avatarMap[user.avatar_key]}
                    alt="User Avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  fullName.charAt(0).toUpperCase()
                )}
              </span>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {fullName}
                </p>
                {username && (
                  <p className="truncate text-xs text-slate-400">
                    @{username}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-[#d8ad4d]">
                  {roleName}
                </p>
              </div>
            </div>

            <div className="my-2 border-t border-white/[0.08]" />
            <button
              type="button"
              onClick={handleProfile}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              <UserRound size={17} />
              My Profile
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
            >
              <LogOut size={17} />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}