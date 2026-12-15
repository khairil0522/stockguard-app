import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    full_name: "",
    password: "",
    confirm_password: "",
    phone_number: "",
    address: "",
    company_name: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (formData.password !== formData.confirm_password) {
      setError("Password confirmation does not match.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        username: formData.username.trim(),
        email: formData.email.trim(),
        full_name: formData.full_name.trim(),
        password: formData.password,
        phone_number: formData.phone_number.trim() || null,
        address: formData.address.trim() || null,
        company_name: formData.company_name.trim() || null,
      };

      await register(payload);

      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[#111213] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#d8ad4d]";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-300";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b0b0c] px-4 py-10">

      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d8ad4d]/10 text-[#d8ad4d]">
            <UserPlus size={28} />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Register to get started with StockGuard.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border border-white/10 bg-[#151617] p-6 sm:p-8"
        >

          {/* Account Information */}
          <section>
            <h2 className="mb-5 text-base font-semibold text-white">
              Account Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>Username *</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  maxLength={50}
                  autoComplete="username"
                  required
                  className={inputClass}
                  placeholder="Choose a username"
                />
              </div>

              <div>
                <label className={labelClass}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className={inputClass}
                  placeholder="Enter your email"
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Full Name *</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  maxLength={150}
                  autoComplete="name"
                  required
                  className={inputClass}
                  placeholder="Enter your full name"
                />
              </div>

            </div>
          </section>

          <div className="border-t border-white/[0.08]" />

          {/* Password */}
          <section>
            <h2 className="mb-5 text-base font-semibold text-white">
              Security
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>Password *</label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                    className={`${inputClass} pr-12`}
                    placeholder="Create a password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Confirm Password *
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirm_password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                    className={`${inputClass} pr-12`}
                    placeholder="Confirm your password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

            </div>
          </section>

          <div className="border-t border-white/[0.08]" />

          {/* Customer Information */}
          <section>
            <h2 className="mb-2 text-base font-semibold text-white">
              Customer Information
            </h2>

            <p className="mb-5 text-xs text-slate-400">
              Additional information. All fields below are optional.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  maxLength={20}
                  autoComplete="tel"
                  className={inputClass}
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className={labelClass}>Company Name</label>
                <input
                  type="text"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  maxLength={150}
                  autoComplete="organization"
                  className={inputClass}
                  placeholder="Enter company name"
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  maxLength={255}
                  autoComplete="street-address"
                  rows={3}
                  className={inputClass}
                  placeholder="Enter your address"
                />
              </div>

            </div>
          </section>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d8ad4d] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#e8c36c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <UserPlus size={18} />
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="text-center text-sm text-slate-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#d8ad4d] hover:text-[#e8c36c]"
            >
              Sign In
            </Link>
          </p>

        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          StockGuard Inventory Management System
        </p>

      </div>
    </div>
  );
}