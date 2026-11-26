import ActionButton from "../common/ActionButton";

const parsePermissionCode = (code) => {
    const parts = code.split(".");

    return {
        module: parts[0] || "-",
        action: parts.slice(1).join(".") || "-",
    };
};

export default function PermissionTable({
    permissions = [],
    onView,
    onEdit,
    onDelete,
}) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
                <thead>
                    <tr className="border-b border-[#292929] bg-[#111113]">
                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Permission
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Description
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Module
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Action
                        </th>

                        <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-slate-500">
                            Action
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {permissions.map((permission) => {
                        const { module, action } =
                            parsePermissionCode(permission.code);

                        return (
                            <tr
                                key={permission.id}
                                className="border-b border-[#292929] transition hover:bg-white/[0.02]"
                            >
                                {/* Permission */}
                                <td className="px-5 py-4">
                                    <div>
                                        <p className="text-sm font-medium text-white">
                                            {permission.name}
                                        </p>

                                        <p className="mt-0.5 text-xs text-slate-600">
                                            {permission.code}
                                        </p>
                                    </div>
                                </td>

                                {/* Description */}
                                <td className="px-5 py-4">
                                    <p className="max-w-md text-sm text-slate-400">
                                        {permission.description || "-"}
                                    </p>
                                </td>

                                {/* Module */}
                                <td className="px-5 py-4">
                                    <span className="inline-flex items-center rounded-md border border-[#292929] bg-[#111113] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                                        {module}
                                    </span>
                                </td>

                                {/* Action */}
                                <td className="px-5 py-4">
                                    <span className="inline-flex items-center rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] font-medium text-[#d9a928]">
                                        {action}
                                    </span>
                                </td>

                                {/* Actions */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <ActionButton
                                            type="view"
                                            label="View"
                                            onClick={() =>
                                                onView(permission)
                                            }
                                        />

                                        <ActionButton
                                            type="edit"
                                            label="Edit"
                                            onClick={() =>
                                                onEdit(permission)
                                            }
                                        />

                                        <ActionButton
                                            type="delete"
                                            label="Delete"
                                            onClick={() =>
                                                onDelete(permission)
                                            }
                                        />
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}