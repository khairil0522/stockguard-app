import { useEffect, useState } from "react";
import { UserRound, Palette, Save, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";

import avatar1 from "../assets/avatars/avatar-1.png";
import avatar2 from "../assets/avatars/avatar-2.png";
import avatar3 from "../assets/avatars/avatar-3.png";
import avatar4 from "../assets/avatars/avatar-4.png";

import { useAuth } from "../context/AuthContext";
import authService from "../services/authService";

const avatarOptions = [
    { key: "default", image: null },
    { key: "avatar-1", image: avatar1 },
    { key: "avatar-2", image: avatar2 },
    { key: "avatar-3", image: avatar3 },
    { key: "avatar-4", image: avatar4 },
];

export default function Profile() {
    const { user, hasRole, updateProfile } = useAuth();

    const isCustomer = hasRole("CUSTOMER");

    // =========================
    // PROFILE STATE
    // =========================

    const [formData, setFormData] = useState({
        full_name: "",
        avatar_key: "",
        avatar_color: "#5b4618",
        phone_number: "",
        address: "",
        company_name: "",
    });

    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    // =========================
    // PASSWORD STATE
    // =========================

    const [passwordData, setPasswordData] = useState({
        current_password: "",
        new_password: "",
        confirm_password: "",
    });

    const [showPassword, setShowPassword] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const [changingPassword, setChangingPassword] = useState(false);
    const [passwordSuccess, setPasswordSuccess] = useState("");
    const [passwordError, setPasswordError] = useState("");

    // =========================
    // LOAD PROFILE
    // =========================

    useEffect(() => {
        if (!user) return;

        setFormData({
            full_name: user.full_name ?? "",
            avatar_key: user.avatar_key ?? "default",
            avatar_color: user.avatar_color ?? "#5b4618",
            phone_number: user.phone_number ?? "",
            address: user.address ?? "",
            company_name: user.company_name ?? "",
        });
    }, [user]);

    // =========================
    // HANDLERS
    // =========================

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePasswordChange = (event) => {
        const { name, value } = event.target;

        setPasswordData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const togglePasswordVisibility = (field) => {
        setShowPassword((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    // =========================
    // UPDATE PROFILE
    // =========================

    const handleSubmit = async (event) => {
        event.preventDefault();

        setSaving(true);
        setSuccess("");
        setError("");

        try {
            const payload = {
                full_name: formData.full_name.trim(),
                avatar_key:
                    formData.avatar_key === "default"
                        ? null
                        : formData.avatar_key,
                avatar_color: formData.avatar_color || null,
            };

            if (isCustomer) {
                payload.phone_number = formData.phone_number || null;
                payload.address = formData.address || null;
                payload.company_name = formData.company_name || null;
            }

            await updateProfile(payload);

            setSuccess("Profile updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to update profile. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // =========================
    // CHANGE PASSWORD
    // =========================

    const handlePasswordSubmit = async (event) => {
        event.preventDefault();

        setPasswordSuccess("");
        setPasswordError("");

        if (
            passwordData.new_password !== passwordData.confirm_password
        ) {
            setPasswordError("New password confirmation does not match.");
            return;
        }

        if (
            passwordData.current_password === passwordData.new_password
        ) {
            setPasswordError(
                "New password must be different from current password."
            );
            return;
        }

        setChangingPassword(true);

        try {
            await authService.changePassword({
                current_password: passwordData.current_password,
                new_password: passwordData.new_password,
            });

            setPasswordSuccess("Password changed successfully.");

            setPasswordData({
                current_password: "",
                new_password: "",
                confirm_password: "",
            });
        } catch (err) {
            console.error("Change Password Error:", err);
            console.error("Response:", err.response?.data);

            setPasswordError(
                err.response?.data?.detail ||
                err.response?.data?.message ||
                err.message ||
                "Unable to change password. Please try again."
            );

        } finally {
            setChangingPassword(false);
        }
    };

    // =========================
    // SHARED STYLES
    // =========================

    const inputClass =
        "w-full min-w-0 rounded-lg border border-white/10 bg-[#111213] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#d8ad4d] focus:ring-1 focus:ring-[#d8ad4d]/30";

    const labelClass =
        "mb-2 block text-sm font-medium text-slate-300";

    const cardClass =
        "rounded-xl border border-white/10 bg-[#151617] p-4 sm:p-6";

    const sectionTitle = (Icon, title, description) => (
        <div className="mb-6 flex items-center gap-3">
            <div className="shrink-0 rounded-lg bg-[#d8ad4d]/10 p-2.5 text-[#d8ad4d]">
                <Icon size={20} />
            </div>

            <div className="min-w-0">
                <h2 className="font-semibold text-white">{title}</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                    {description}
                </p>
            </div>
        </div>
    );

    const feedback = (message, type) => {
        if (!message) return null;

        const isSuccess = type === "success";

        return (
            <div
                className={`rounded-lg border px-4 py-3 text-sm ${isSuccess
                    ? "border-green-500/20 bg-green-500/10 text-green-400"
                    : "border-red-500/20 bg-red-500/10 text-red-400"
                    }`}
            >
                {message}
            </div>
        );
    };

    const passwordInput = (name, label, field) => (
        <div>
            <label className={labelClass}>{label}</label>

            <div className="relative">
                <input
                    type={showPassword[field] ? "text" : "password"}
                    name={name}
                    value={passwordData[name]}
                    onChange={handlePasswordChange}
                    required
                    autoComplete="off"
                    className={`${inputClass} pr-12`}
                    placeholder={`Enter ${label.toLowerCase()}`}
                />

                <button
                    type="button"
                    onClick={() => togglePasswordVisibility(field)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#d8ad4d]"
                    aria-label={`Toggle ${label} visibility`}
                >
                    {showPassword[field] ? (
                        <EyeOff size={18} />
                    ) : (
                        <Eye size={18} />
                    )}
                </button>
            </div>
        </div>
    );

    // =========================
    // RENDER
    // =========================

    return (
        <div className="space-y-6 p-4 sm:p-6 lg:p-8">

            {/* PAGE HEADER */}

            <div>
                <h1 className="text-2xl font-semibold text-white">
                    My Profile
                </h1>

                <p className="mt-1 text-sm text-slate-400">
                    Manage your personal information and account security.
                </p>
            </div>

            {/* PROFILE FORM */}

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* PERSONAL INFORMATION */}

                <section className={cardClass}>
                    {sectionTitle(
                        UserRound,
                        "Personal Information",
                        "Your basic account information."
                    )}

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label className={labelClass}>Username</label>

                            <input
                                type="text"
                                value={user?.username ?? ""}
                                disabled
                                className={`${inputClass} cursor-not-allowed opacity-50`}
                            />

                            <p className="mt-1.5 text-xs text-slate-500">
                                Username cannot be changed.
                            </p>
                        </div>

                        <div>
                            <label className={labelClass}>Email Address</label>

                            <input
                                type="email"
                                value={user?.email ?? ""}
                                disabled
                                className={`${inputClass} cursor-not-allowed opacity-50`}
                            />

                            <p className="mt-1.5 text-xs text-slate-500">
                                Email cannot be changed.
                            </p>
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>Full Name</label>

                            <input
                                type="text"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                maxLength={150}
                                required
                                className={inputClass}
                                placeholder="Enter your full name"
                            />
                        </div>

                        {isCustomer && (
                            <>
                                <div>
                                    <label className={labelClass}>Phone Number</label>

                                    <input
                                        type="tel"
                                        name="phone_number"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        maxLength={20}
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
                                        className={inputClass}
                                        placeholder="Enter company name"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className={labelClass}>Address</label>

                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        maxLength={255}
                                        rows={3}
                                        className={inputClass}
                                        placeholder="Enter your address"
                                    />
                                </div>
                            </>
                        )}

                    </div>
                </section>

                {/* AVATAR SETTINGS */}

                <section className={cardClass}>
                    {sectionTitle(
                        Palette,
                        "Avatar Settings",
                        "Customize your profile appearance."
                    )}

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                        {/* AVATAR PREVIEW */}

                        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#d8ad4d]">
                            {formData.avatar_key &&
                                formData.avatar_key !== "default" ? (
                                <img
                                    src={
                                        avatarOptions.find(
                                            (item) => item.key === formData.avatar_key
                                        )?.image || avatar1
                                    }
                                    alt="Profile Avatar"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div
                                    className="flex h-full w-full items-center justify-center text-2xl font-semibold text-white"
                                    style={{ backgroundColor: formData.avatar_color }}
                                >
                                    {formData.full_name.charAt(0).toUpperCase() || "U"}
                                </div>
                            )}
                        </div>

                        {/* AVATAR SETTINGS */}
                        <div className="mt-6">
                            <label className={labelClass}>
                                Choose Your Avatar
                            </label>

                            <div className="grid grid-cols-5 gap-3">
                                {avatarOptions.map((avatar) => {
                                    const selected =
                                        (formData.avatar_key || "default") === avatar.key;

                                    return (
                                        <button
                                            key={avatar.key}
                                            type="button"
                                            onClick={() =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    avatar_key: avatar.key,
                                                }))
                                            }
                                            className={`flex h-[76px] w-full items-center justify-center rounded-xl border-2 p-1 transition ${selected
                                                ? "border-[#d8ad4d] bg-[#d8ad4d]/10"
                                                : "border-white/10 hover:border-[#d8ad4d]/50"
                                                }`}
                                        >
                                            {avatar.image ? (
                                                <img
                                                    src={avatar.image}
                                                    alt={avatar.key}
                                                    className="h-full w-full rounded-lg object-cover"
                                                />
                                            ) : (
                                                <div
                                                    className="flex h-full w-full items-center justify-center rounded-lg text-xl font-semibold text-white"
                                                    style={{ backgroundColor: formData.avatar_color }}
                                                >
                                                    {formData.full_name.charAt(0).toUpperCase() || "U"}
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* AVATAR INPUTS */}

                        <div className="grid min-w-0 flex-1 grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label className={labelClass}>Avatar Key</label>

                                <input
                                    type="text"
                                    value={formData.avatar_key || "Default"}
                                    disabled
                                    className={`${inputClass} cursor-not-allowed opacity-60`}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Avatar Color</label>

                                <div className="flex h-11 items-center gap-3 rounded-lg border border-white/10 bg-[#111213] px-3">
                                    <input
                                        type="color"
                                        name="avatar_color"
                                        value={formData.avatar_color}
                                        onChange={handleChange}
                                        className="h-8 w-10 cursor-pointer rounded bg-transparent"
                                    />

                                    <span className="text-sm text-slate-300">
                                        {formData.avatar_color}
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* PROFILE FEEDBACK */}

                {feedback(success, "success")}
                {feedback(error, "error")}

                {/* PROFILE SUBMIT */}

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d8ad4d] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#e8c36c] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                        <Save size={17} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>

            </form>

            {/* CHANGE PASSWORD */}

            <form
                onSubmit={handlePasswordSubmit}
                className={`${cardClass} space-y-6`}
            >
                {sectionTitle(
                    Lock,
                    "Change Password",
                    "Update your password to keep your account secure."
                )}

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    <div className="md:col-span-2">
                        {passwordInput(
                            "current_password",
                            "Current Password",
                            "current"
                        )}
                    </div>

                    {passwordInput(
                        "new_password",
                        "New Password",
                        "new"
                    )}

                    {passwordInput(
                        "confirm_password",
                        "Confirm New Password",
                        "confirm"
                    )}

                </div>

                {/* SECURITY NOTE */}

                <div className="flex items-start gap-3 rounded-lg border border-[#d8ad4d]/10 bg-[#d8ad4d]/5 p-4">
                    <ShieldCheck
                        size={19}
                        className="mt-0.5 shrink-0 text-[#d8ad4d]"
                    />

                    <p className="text-xs leading-relaxed text-slate-400">
                        Choose a strong password that you don't use for other
                        accounts. Make sure your new password is different from
                        your current password.
                    </p>
                </div>

                {/* PASSWORD FEEDBACK */}

                {feedback(passwordSuccess, "success")}
                {feedback(passwordError, "error")}

                {/* PASSWORD SUBMIT */}

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={changingPassword}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d8ad4d] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#e8c36c] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                        <Lock size={17} />
                        {changingPassword
                            ? "Updating..."
                            : "Update Password"}
                    </button>
                </div>

            </form>

        </div>
    );
}