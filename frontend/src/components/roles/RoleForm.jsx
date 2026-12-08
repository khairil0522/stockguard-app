import { useEffect, useState } from "react";

export default function RoleForm({
    mode = "create",
    role = null,
    onSubmit,
    onCancel,
}) {
    const isEdit = mode === "edit";
    const isSystemRole = role?.is_system === true;

    const isReadOnly = mode === "view" || isSystemRole;

    const [form, setForm] = useState({
        name: "",
        description: "",
    });

    useEffect(() => {
        if (role) {
            setForm({
                name: role.name ?? "",
                description: role.description ?? "",
            });
        } else {
            setForm({
                name: "",
                description: "",
            });
        }
    }, [role]);

    const handleChange = (event) => {
        if (isReadOnly) return;

        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (isReadOnly) return;

        const name = form.name.trim();

        if (!name) {
            return;
        }

        onSubmit({
            name,
            description: form.description.trim(),
        });
    };

    const inputClass =
        "w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928] disabled:cursor-not-allowed disabled:opacity-60";

    const labelClass =
        "mb-1.5 block text-xs font-medium text-slate-400";

    return (
        <form onSubmit={handleSubmit}>
            <div className="space-y-5 p-4 sm:p-6">

                {/* Protected Notice */}
                {isReadOnly && (
                    <div className="rounded-lg border border-[#5b4618] bg-[#5b4618]/10 px-4 py-3">
                        <p className="text-xs font-medium text-[#d9a928]">
                            System Role
                        </p>

                        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                            This is a built-in system role and cannot be modified.
                        </p>
                    </div>
                )}

                {/* Role Name */}
                <div>
                    <label htmlFor="name" className={labelClass}>
                        Role Name
                    </label>

                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter role name"
                        disabled={isReadOnly}
                        required
                        className={inputClass}
                    />

                    {!isEdit && (
                        <p className="mt-1.5 text-[11px] text-slate-600">
                            Use a clear and unique role name.
                        </p>
                    )}
                </div>

                {/* Description */}
                <div>
                    <label htmlFor="description" className={labelClass}>
                        Description
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter role description"
                        rows={4}
                        disabled={isReadOnly}
                        className={`${inputClass} resize-none`}
                    />
                </div>

            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-[#292929] px-4 py-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-6">
                <button
                    type="button"
                    onClick={onCancel}
                    className="w-full rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#5b4618] hover:text-white sm:w-auto"
                >
                    {isReadOnly ? "Close" : "Cancel"}
                </button>

                {!isReadOnly && (
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-[#d9a928] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5ba3c] sm:w-auto"
                    >
                        {isEdit ? "Save Changes" : "Create Role"}
                    </button>
                )}
            </div>
        </form>
    );
}