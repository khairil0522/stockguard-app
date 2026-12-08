import { useEffect, useState } from "react";

export default function PermissionForm({
    mode = "create",
    permission = null,
    onSubmit,
    onCancel,
}) {
    const isEdit = mode === "edit";

    const [form, setForm] = useState({
        code: "",
        name: "",
        description: "",
    });

    useEffect(() => {
        if (permission) {
            setForm({
                code: permission.code ?? "",
                name: permission.name ?? "",
                description: permission.description ?? "",
            });
        } else {
            setForm({
                code: "",
                name: "",
                description: "",
            });
        }
    }, [permission]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        onSubmit({
            code: form.code.trim(),
            name: form.name.trim(),
            description: form.description.trim(),
        });
    };

    const inputClass =
        "w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]";

    const labelClass =
        "mb-1.5 block text-xs font-medium text-slate-400";

    return (
        <form onSubmit={handleSubmit}>
            <div className="space-y-5 p-4 sm:p-6">

                {/* Permission Code */}
                <div>
                    <label
                        htmlFor="code"
                        className={labelClass}
                    >
                        Permission Code
                    </label>

                    <input
                        id="code"
                        name="code"
                        type="text"
                        value={form.code}
                        onChange={handleChange}
                        placeholder="e.g. product.create"
                        className={`${inputClass} ${isEdit ? "cursor-not-allowed opacity-60" : ""
                            }`}
                        readOnly={isEdit}
                        required
                    />

                    <p className="mt-1.5 text-[11px] text-slate-600">
                        Use a unique permission code such as product.create.
                    </p>
                </div>

                {/* Permission Name */}
                <div>
                    <label
                        htmlFor="name"
                        className={labelClass}
                    >
                        Permission Name
                    </label>

                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Create Product"
                        className={inputClass}
                        required
                    />
                </div>

                {/* Description */}
                <div>
                    <label
                        htmlFor="description"
                        className={labelClass}
                    >
                        Description
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Describe what this permission allows"
                        rows={3}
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
                    Cancel
                </button>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-[#d9a928] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5ba3c] sm:w-auto"
                >
                    {isEdit ? "Save Changes" : "Create Permission"}
                </button>
            </div>  
        </form>
    );
}