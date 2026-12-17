import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import logo from "../assets/stockguard-logo.png";
import loginIllustration from "../assets/login-illustration.webp";
import authService from "../services/authService";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");
  const [checkingToken, setCheckingToken] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        setError("Invalid or missing password reset link.");
        setCheckingToken(false);
        return;
      }

      try {
        await authService.validateResetToken(token);
        setTokenValid(true);

      } catch (error) {
        const detail = error.response?.data?.detail;

        setError(
          typeof detail === "string"
            ? detail
            : detail?.message || "Invalid or expired reset link."
        );

      } finally {
        setCheckingToken(false);
      }
    };

    validateToken();
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!token) {
      setError("Invalid or missing password reset link.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password confirmation does not match.");
      return;
    }

    try {
      setLoading(true);

      await authService.resetPassword({
        token,
        new_password: password,
      });

      setSubmitted(true);

    } catch (error) {
      const responseDetail = error.response?.data?.detail;

      const errorMessage =
        typeof responseDetail === "string"
          ? responseDetail
          : responseDetail?.message ||
          error.response?.data?.message ||
          "Unable to reset password. Please try again.";

      setError(errorMessage);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#080808] text-white">
      <div className="flex min-h-screen">

        {/* Left - Branding */}
        <div className="relative hidden w-1/2 overflow-hidden lg:flex">
          <div className="absolute -left-32 -top-40 h-96 w-[700px] rotate-[-45deg] bg-gradient-to-r from-transparent via-[#9f7625]/40 to-transparent" />

          <div className="relative z-10 flex w-full flex-col items-center justify-center px-12">
            <img src={logo} alt="StockGuard" className="mb-6 w-36" />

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

          <div className="absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d9a928]/10 blur-3xl" />
        </div>

        {/* Right - Reset Password */}
        <div className="relative flex w-full items-center justify-center px-6 py-6 lg:w-1/2 lg:py-4">
          <div className="absolute -right-40 -bottom-40 h-96 w-[700px] rotate-[-45deg] bg-gradient-to-r from-transparent via-[#9f7625]/20 to-transparent" />

          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#9f7625]/60 bg-[#0d0d0d]/90 p-6 shadow-[0_0_60px_rgba(217,169,40,0.08)] sm:p-8">

            {checkingToken ? (
              <div className="py-12 text-center">
                <p className="text-white/60">
                  Verifying password reset link...
                </p>
              </div>
            ) : !tokenValid ? (
              <div className="py-8 text-center">
                <h2 className="text-3xl font-bold text-red-400">
                  Invalid or Expired Link
                </h2>

                <p className="mt-4 text-white/60">
                  Your password reset link is invalid or has expired.
                  Please request a new reset link.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="mt-8 w-full rounded-xl bg-gradient-to-r from-[#d9a928] to-[#f0c94f] p-3 font-bold text-black"
                >
                  Request New Reset Link
                </button>
              </div>
            ) : !submitted ? (
              <>
                <div className="mb-6">
                  <div className="mb-6 flex h-12 w-14 items-center justify-center rounded-2xl border border-[#d9a928]/30 bg-[#d9a928]/10">
                    <ShieldCheck size={28} className="text-[#d9a928]" />
                  </div>

                  <h2 className="text-4xl font-bold">
                    Reset <span className="text-[#d9a928]">Password</span>
                  </h2>

                  <p className="mt-3 text-lg leading-relaxed text-white/60">
                    Create a new password for your account.
                    Make sure it is strong and easy for you to remember.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                  {/* New Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      New Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={21}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
                      />

                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter your new password"
                        required
                        className="h-12 w-full rounded-xl border border-white/20 bg-white/[0.04] pl-12 pr-12 text-white outline-none transition placeholder:text-white/35 focus:border-[#d9a928] focus:ring-1 focus:ring-[#d9a928]"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-[#d9a928]"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Confirm New Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={21}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
                      />

                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(event) =>
                          setConfirmPassword(event.target.value)
                        }
                        placeholder="Confirm your new password"
                        required
                        className="h-12 w-full rounded-xl border border-white/20 bg-white/[0.04] pl-12 pr-12 text-white outline-none transition placeholder:text-white/35 focus:border-[#d9a928] focus:ring-1 focus:ring-[#d9a928]"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-[#d9a928]"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={21} />
                        ) : (
                          <Eye size={21} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                      {error}
                    </div>
                  )}

                  {/* Password Requirements */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="mb-2 text-sm font-semibold text-white/80">
                      Password requirements
                    </p>

                    <ul className="space-y-1 text-sm text-white/50">
                      <li>• At least 8 characters</li>
                      <li>• Passwords must match</li>
                    </ul>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !token}
                    className="flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#d9a928] to-[#f0c94f] text-base font-bold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <ShieldCheck size={20} />
                    {loading ? "Resetting Password..." : "Reset Password"}
                  </button>
                </form>
              </>
            ) : (
              /* Success State */
              <div className="py-6 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                  <CheckCircle2 size={40} className="text-emerald-400" />
                </div>

                <p className="mt-2 text-base leading-relaxed text-white/60">
                  Password <span className="text-[#d9a928]">Updated!</span>
                </p>

                <p className="mt-4 leading-relaxed text-white/60">
                  Your password has been successfully updated.
                  You can now sign in using your new password.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#d9a928] to-[#f0c94f] font-bold text-black transition hover:brightness-110"
                >
                  <ShieldCheck size={20} />
                  Back to Sign In
                </button>
              </div>
            )}

            {!checkingToken && tokenValid && !submitted && (
              <div className="mt-5 border-t border-white/10 pt-4">
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-[#d8ad4d] transition hover:text-[#f0c94f]"
                >
                  <ArrowLeft size={18} />
                  Back to Sign In
                </Link>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;