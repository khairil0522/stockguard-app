import ActionButton from "../common/ActionButton";

export default function RoleTable({
    roles = [],
    onView,
    onEdit,
    onDelete,
    onToggleStatus,
}) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
                <thead>
                    <tr className="border-b border-[#292929] bg-[#111113]">
                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Role
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Description
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Status
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Type
                        </th>

                        <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-slate-500">
                            Action
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {roles.map((role) => (
                        <tr
                            key={role.id}
                            className="border-b border-[#292929] transition hover:bg-white/[0.02]"
                        >
                            {/* Role */}
                            <td className="px-5 py-4">
                                <div>
                                    <p className="text-sm font-medium text-white">
                                        {role.name}
                                    </p>

                                    <p className="mt-0.5 text-xs text-slate-600">
                                        {role.id}
                                    </p>
                                </div>
                            </td>

                            {/* Description */}
                            <td className="px-5 py-4">
                                <p className="max-w-md text-sm text-slate-400">
                                    {role.description || "-"}
                                </p>
                            </td>

                            {/* Status */}
                            <td className="px-5 py-4">
                                <span
                                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${role.is_active
                                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                            : "border-red-500/20 bg-red-500/10 text-red-400"
                                        }`}
                                >
                                    {role.is_active
                                        ? "Active"
                                        : "Inactive"}
                                </span>
                            </td>

                            {/* Type */}
                            <td className="px-5 py-4">
                                <span
                                    className={`inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-medium ${role.is_system
                                            ? "border-[#5b4618] bg-[#5b4618]/20 text-[#d9a928]"
                                            : "border-[#292929] bg-[#111113] text-slate-400"
                                        }`}
                                >
                                    {role.is_system
                                        ? "System"
                                        : "Custom"}
                                </span>
                            </td>

                            {/* Action */}
                            <td className="px-5 py-4">
                                <div className="flex items-center justify-end gap-2">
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
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}