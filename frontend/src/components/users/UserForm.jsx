import { useEffect, useState } from "react";



export default function UserForm({
    mode = "create",
    user = null,
    roles = [],
    canManageRole = false,
    isSuperadmin = false,
    onSubmit,
    onCancel,
}) {
    const isEdit = mode === "edit";

    const [form, setForm] = useState({
        username: "",
        email: "",
        full_name: "",
        password: "",
        role_id: "",
        phone_number: "",
        address: "",
        company_name: "",
    });

    useEffect(() => {
        if (user) {
            setForm({
                username: user.username ?? "",
                email: user.email ?? "",
                full_name: user.full_name ?? "",
                password: "",
                role_id: user.role_id ?? "",
                phone_number: user.phone_number ?? "",
                address: user.address ?? "",
                company_name: user.company_name ?? "",
            });
        }
    }, [user]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const payload = {
            ...form,
        };

        if (isEdit && !form.password) {
            delete payload.password;
        }

        if (isEdit && !canManageRole) {
            delete payload.role_id;
        }

        if (!isCustomer) {
            delete payload.phone_number;
            delete payload.address;
            delete payload.company_name;
        }

        onSubmit(payload);
    };

    const inputClass =
        "w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]";

    const labelClass =
        "mb-1.5 block text-xs font-medium text-slate-400";

    const availableRoles = roles.filter((role) => {
        if (isSuperadmin) {
            return role.name !== "SUPERADMIN";
        }

        return !["SUPERADMIN", "ADMIN"].includes(role.name);
    });

    const isCustomer = isEdit
        ? user?.roles?.some((role) =>
            (typeof role === "string" ? role : role.name) === "CUSTOMER"
        )
        : roles.find((role) => role.id === form.role_id)?.name === "CUSTOMER";

    return (
        <form onSubmit={handleSubmit}>
            <div className="space-y-5 p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className={labelClass}>
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="full_name"
                            value={form.full_name}
                            onChange={handleChange}
                            placeholder="Enter full name"
                            className={inputClass}
                            required
                        />
                    </div>

                    {!isEdit && (
                        <div>
                            <label className={labelClass}>
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={form.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                className={inputClass}
                                required
                            />
                        </div>
                    )}

                    {!isEdit && (
                        <div>
                            <label className={labelClass}>
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Enter email"
                                className={inputClass}
                                required
                            />
                        </div>
                    )}

                    <div>
                        <label className={labelClass}>
                            {isEdit ? "New Password (Optional)" : "Password"}
                            {isEdit && (
                                <span className="ml-1 text-slate-600">
                                    (leave blank to keep current)
                                </span>
                            )}
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder={
                                isEdit
                                    ? "Enter new password"
                                    : "Enter password"
                            }
                            className={inputClass}
                            required={!isEdit}
                        />
                    </div>

                    {!isEdit && (
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Role
                            </label>

                            <select
                                name="role_id"
                                value={form.role_id}
                                onChange={handleChange}
                                disabled={isEdit && !canManageRole}
                                required
                                className={`${inputClass} ${isEdit && !canManageRole
                                    ? "cursor-not-allowed opacity-50"
                                    : ""
                                    }`}
                            >
                                <option value="">
                                    Select role
                                </option>

                                {availableRoles.map((role) => (
                                    <option key={role.id} value={role.id}>
                                        {role.name}
                                    </option>
                                ))}
                            </select>

                            {isEdit && !canManageRole && (
                                <p className="mt-1.5 text-[11px] text-slate-600">
                                    Only ADMIN and SUPERADMIN can change user roles.
                                </p>
                            )}
                        </div>
                    )}


                    {isCustomer && (
                        <>
                            <div>
                                <label className={labelClass}>
                                    Phone Number
                                </label>

                                <input
                                    type="text"
                                    name="phone_number"
                                    value={form.phone_number}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Company Name
                                </label>

                                <input
                                    type="text"
                                    name="company_name"
                                    value={form.company_name}
                                    onChange={handleChange}
                                    placeholder="Enter company name"
                                    className={inputClass}
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className={labelClass}>
                                    Address
                                </label>

                                <textarea
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    placeholder="Enter address"
                                    rows={3}
                                    className={`${inputClass} resize-none`}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-[#292929] px-4 py-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-6">
                <button
                    type="button"
                    onClick={onCancel}
                    className="w-full rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#5b4618] hover:text-white sm:w-auto"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-[#d9a928] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5ba3c] sm:w-auto"
                >
                    {isEdit ? "Save Changes" : "Create User"}
                </button>
            </div>
        </form>
    );
}