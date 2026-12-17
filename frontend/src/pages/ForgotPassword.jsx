import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";

import logo from "../assets/stockguard-logo.png";
import loginIllustration from "../assets/login-illustration.webp";
import authService from "../services/authService";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);

      await authService.forgotPassword(email);

      setSubmitted(true);

    } catch (error) {
      setError(
        error.response?.data?.detail ||
        "Unable to process your request. Please try again."
      );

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

          <div className="absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d9a928]/10 blur-3xl" />
        </div>

        {/* Right - Forgot Password */}
        <div className="relative flex w-full items-center justify-center px-6 py-12 lg:w-1/2">

          <div className="absolute -right-40 -bottom-40 h-96 w-[700px] rotate-[-45deg] bg-gradient-to-r from-transparent via-[#9f7625]/20 to-transparent" />

          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#9f7625]/60 bg-[#0d0d0d]/90 p-8 shadow-[0_0_60px_rgba(217,169,40,0.08)] sm:p-10">

            {!submitted ? (
              <>
                {/* Heading */}
                <div className="mb-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d9a928]/30 bg-[#d9a928]/10">
                    <ShieldCheck
                      size={28}
                      className="text-[#d9a928]"
                    />
                  </div>

                  <h2 className="text-4xl font-bold">
                    Forgot <span className="text-[#d9a928]">Password?</span>
                  </h2>

                  <p className="mt-3 text-lg leading-relaxed text-white/60">
                    No worries. Enter your registered email address
                    and we'll send you instructions to reset your password.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={22}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
                      />

                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Enter your registered email"
                        required
                        className="h-14 w-full rounded-xl border border-white/20 bg-white/[0.04] pl-12 pr-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#d9a928] focus:ring-1 focus:ring-[#d9a928]"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                      {error}
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#d9a928] to-[#f0c94f] text-base font-bold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send size={20} />
                    {loading ? "Sending..." : "Send Reset Link"}
                  </button>

                </form>
              </>
            ) : (
              /* Success State */
              <div className="py-6 text-center">

                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                  <Mail
                    size={36}
                    className="text-emerald-400"
                  />
                </div>

                <h2 className="text-3xl font-bold">
                  Check Your <span className="text-[#d9a928]">Email</span>
                </h2>

                <p className="mt-4 leading-relaxed text-white/60">
                  If an account exists for this email address,
                  you will receive instructions to reset your password.
                </p>

                <p className="mt-4 break-all font-medium text-[#d9a928]">
                  {email}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail("");
                  }}
                  className="mt-8 text-sm text-white/50 transition hover:text-[#d9a928]"
                >
                  Try another email address
                </button>

              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#d8ad4d] transition hover:text-[#f0c94f]"
              >
                <ArrowLeft size={18} />
                Back to Sign In
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;