import { Shield, X } from "lucide-react";
import ActionButton from "../common/ActionButton";

export default function RoleTable({
    roles = [],
    onView,
    onEdit,
    onDelete,
}) {
    const renderStatus = (role) => (
        <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                role.is_active
                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                    : "border-red-500/20 bg-red-500/10 text-red-400"
            }`}
        >
            {role.is_active ? "Active" : "Inactive"}
        </span>
    );

    const renderType = (role) => (
        <span
            className={`inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                role.is_system
                    ? "border-[#5b4618] bg-[#5b4618]/20 text-[#d9a928]"
                    : "border-[#292929] bg-[#111113] text-slate-400"
            }`}
        >
            {role.is_system ? "System" : "Custom"}
        </span>
    );

    const renderActions = (role) => (
        <div className="flex flex-wrap items-center gap-2">
            <ActionButton
                type="view"
                label="View"
                onClick={() => onView(role)}
            />

            {!role.is_system && (
                <>
                    <ActionButton
                        type="edit"
                        label="Edit"
                        onClick={() => onEdit(role)}
                    />

                    <ActionButton
                        type="delete"
                        label="Delete"
                        onClick={() => onDelete(role)}
                    />
                </>
            )}
        </div>
    );

    return (
        <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[800px] text-left">
                    <thead>
                        <tr className="border-b border-[#292929] bg-[#111113]">
                            {["Role", "Description", "Status", "Type", "Action"].map(
                                (heading) => (
                                    <th
                                        key={heading}
                                        className={`px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500 ${
                                            heading === "Action" ? "text-right" : ""
                                        }`}
                                    >
                                        {heading}
                                    </th>
                                )
                            )}
                        </tr>
                    </thead>

                    <tbody>
                        {roles.map((role) => (
                            <tr
                                key={role.id}
                                className="border-b border-[#292929] transition hover:bg-white/[0.02]"
                            >
                                <td className="px-5 py-4">
                                    <p className="text-sm font-medium text-white">
                                        {role.name}
                                    </p>
                                    <p className="mt-0.5 break-all text-xs text-slate-600">
                                        {role.id}
                                    </p>
                                </td>

                                <td className="px-5 py-4">
                                    <p className="max-w-md break-words text-sm text-slate-400">
                                        {role.description || "-"}
                                    </p>
                                </td>

                                <td className="px-5 py-4">
                                    {renderStatus(role)}
                                </td>

                                <td className="px-5 py-4">
                                    {renderType(role)}
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        {renderActions(role)}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile & Small Tablet Cards */}
            <div className="space-y-3 p-3 md:hidden">
                {roles.map((role) => (
                    <div
                        key={role.id}
                        className="space-y-4 rounded-xl border border-[#292929] bg-[#111113] p-4"
                    >
                        {/* Role Information */}
                        <div className="flex min-w-0 items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#292929] bg-[#151517]">
                                <Shield size={18} className="text-slate-500" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="break-words text-sm font-semibold text-white">
                                    {role.name}
                                </p>

                                <p className="mt-1 break-all text-[10px] text-slate-600">
                                    ID: {role.id}
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="border-t border-[#292929] pt-3">
                            <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                                Description
                            </p>
                            <p className="break-words text-sm leading-relaxed text-slate-400">
                                {role.description || "-"}
                            </p>
                        </div>

                        {/* Status & Type */}
                        <div className="flex flex-wrap items-center gap-2 border-t border-[#292929] pt-3">
                            {renderStatus(role)}
                            {renderType(role)}
                        </div>

                        {/* Actions */}
                        <div className="border-t border-[#292929] pt-3">
                            <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                                Actions
                            </p>
                            {renderActions(role)}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
