import ActionButton from "../common/ActionButton";

export default function RolePermissionTable({
    roles = [],
    onView,
    onManage,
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
                            Permissions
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

                            {/* Permission Count */}
                            <td className="px-5 py-4">
                                <span className="inline-flex items-center rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] font-medium text-[#d9a928]">
                                    {role.permission_count ?? 0} Permissions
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

                                    <ActionButton
                                        type="edit"
                                        label="Manage Permissions"
                                        onClick={() => onManage(role)}
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}