
import ActionButton from "../common/ActionButton";

const parsePermissionCode = (code = "") => {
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
        <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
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
                                Manage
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
                                    <td className="px-5 py-4">
                                        <p className="text-sm font-medium text-white">
                                            {permission.name}
                                        </p>
                                        <p className="mt-0.5 break-all text-xs text-slate-600">
                                            {permission.code}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4">
                                        <p className="max-w-md text-sm text-slate-400">
                                            {permission.description || "-"}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className="inline-flex items-center rounded-md border border-[#292929] bg-[#111113] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                                            {module}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className="inline-flex items-center rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] font-medium text-[#d9a928]">
                                            {action}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <ActionButton
                                                type="view"
                                                label="View"
                                                onClick={() => onView(permission)}
                                            />
                                            <ActionButton
                                                type="edit"
                                                label="Edit"
                                                onClick={() => onEdit(permission)}
                                            />
                                            <ActionButton
                                                type="delete"
                                                label="Delete"
                                                onClick={() => onDelete(permission)}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-[#292929] md:hidden">
                {permissions.map((permission) => {
                    const { module, action } =
                        parsePermissionCode(permission.code);

                    return (
                        <div
                            key={permission.id}
                            className="space-y-3 p-4"
                        >
                            <div className="min-w-0">
                                <p className="break-words text-sm font-medium text-white">
                                    {permission.name}
                                </p>
                                <p className="mt-1 break-all text-xs text-slate-600">
                                    {permission.code}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-[11px] text-slate-600">
                                    Description
                                </p>
                                <p className="break-words text-xs text-slate-400">
                                    {permission.description || "-"}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <span className="inline-flex items-center rounded-md border border-[#292929] bg-[#111113] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                                    {module}
                                </span>

                                <span className="inline-flex items-center rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] font-medium text-[#d9a928]">
                                    {action}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                <ActionButton
                                    type="view"
                                    label="View"
                                    onClick={() => onView(permission)}
                                />
                                <ActionButton
                                    type="edit"
                                    label="Edit"
                                    onClick={() => onEdit(permission)}
                                />
                                <ActionButton
                                    type="delete"
                                    label="Delete"
                                    onClick={() => onDelete(permission)}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
