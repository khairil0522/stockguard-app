import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, LogIn, User } from "lucide-react";
import logo from "../assets/stockguard-logo.png";
import loginIllustration from "../assets/login-illustration.webp";
import DialogBox from "../components/common/DialogBox";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const Login = () => {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [dialog, setDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info",
    onConfirm: null,
    onCancel: null,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const result = await login(username, password);

      if (result) {
        const from = location.state?.from?.pathname || "/dashboard";
        navigate(from, { replace: true });
      } else {
        setDialog({
          isOpen: true,
          title: "Login Failed",
          message: messageRandom,
          type: "warning",
        });
      }
    } catch (error) {
      console.error("Failed to login:", error);

      const isServiceUnavailable =
        error.response?.status === 503 ||
        (
          !error.response &&
          [
            "ERR_NETWORK",
            "ECONNABORTED",
            "ETIMEDOUT",
          ].includes(error.code)
        );

      if (isServiceUnavailable) {
        return;
      }

      setDialog({
        isOpen: true,
        title: "Login Error",
        message:
          error.response?.data?.detail ||
          "Unable to connect to the server. Please try again.",
        type: "error",
      });
    }
  };


  return (
    <div className="h-screen overflow-hidden bg-[#080808] text-white">
      <div className="flex h-full">

        {/* Left - Branding */}
        <div className="relative hidden w-1/2 overflow-hidden lg:flex">
          {/* Gold decoration */}
          <div className="absolute -left-32 -top-40 h-96 w-[700px] rotate-[-45deg] bg-gradient-to-r from-transparent via-[#9f7625]/40 to-transparent" />

          <div className="relative z-10 flex w-full flex-col items-center justify-center px-12">
            <img
              src={logo}
              alt="StockGuard"
              className="mb-6 w-36"
            />

            <h1 className="text-5xl font-bold tracking-tight">
              <span className="text-[#d9a928]">Stock</span>
              <span className="text-white">Guard</span>
            </h1>

            <p className="mt-3 text-lg text-white/70">
              Inventory & Stock Reservation System
            </p>

            <img
              src={loginIllustration}
              alt="Inventory management"
              className="mt-12 w-full max-w-xl"
            />
          </div>

          {/* Bottom decorative glow */}
          <div className="absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d9a928]/10 blur-3xl" />
        </div>

        {/* Right - Login */}
        <div className="relative flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
          {/* Right background decoration */}
          <div className="absolute -right-40 -bottom-40 h-96 w-[700px] rotate-[-45deg] bg-gradient-to-r from-transparent via-[#9f7625]/20 to-transparent" />

          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#9f7625]/60 bg-[#0d0d0d]/90 p-8 shadow-[0_0_60px_rgba(217,169,40,0.08)] sm:p-10">

            {/* Heading */}
            <div className="mb-10">
              <h2 className="text-4xl font-bold">
                Sign In to{" "}
                <span className="text-[#d9a928]">Stock</span>
                <span className="text-white">Guard</span>
              </h2>

              <p className="mt-3 text-lg text-white/60">
                Access your inventory management system
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-semibold text-white"
                >
                  Username
                </label>

                <div className="relative">
                  <User
                    size={22}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
                  />

                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Enter username"
                    className="h-14 w-full rounded-xl border border-white/20 bg-white/[0.04] pl-12 pr-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#d9a928] focus:ring-1 focus:ring-[#d9a928]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-white"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={22}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter password"
                    className="h-14 w-full rounded-xl border border-white/20 bg-white/[0.04] pl-12 pr-12 text-white outline-none transition placeholder:text-white/35 focus:border-[#d9a928] focus:ring-1 focus:ring-[#d9a928]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-[#d9a928]"
                  >
                    {showPassword ? (
                      <EyeOff size={22} />
                    ) : (
                      <Eye size={22} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between gap-4">
                <label className="flex cursor-pointer items-center gap-3 text-sm text-white/70">
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-[#d9a928]"
                  />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-[#d9a928] transition hover:text-[#f0c94f]"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#d9a928] to-[#f0c94f] text-base font-bold text-black transition hover:brightness-110 active:scale-[0.99]"
              >
                <LogIn size={21} />
                Sign In
              </button>

            </form>
            <p className="mt-5 text-center text-sm text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#d8ad4d] hover:text-[#e8c36c]"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>

      </div>
      {/* Dialog */}
      <DialogBox
        isOpen={dialog.isOpen}
        title={dialog.title}
        message={dialog.message}
        type={dialog.type}
        onConfirm={
          dialog.onConfirm ??
          (() => {
            setDialog((prev) => ({
              ...prev,
              isOpen: false,
            }));
          })
        }
        onCancel={dialog.onCancel}
      />
    </div>
  );
};

export default Login;