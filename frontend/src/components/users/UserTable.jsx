
import { UserRound, X } from "lucide-react";
import ActionButton from "../common/ActionButton";

export default function UserTable({
    users = [],
    onView,
    onEdit,
    onToggleActive,
    onToggleBlock,
    onManageRole,
    onRemoveRole,
    canManageRole,
}) {
    const isCustomer = (user) =>
        user.roles?.some((role) => role.name === "CUSTOMER");

    const renderRoles = (user) => (
        <div className="flex flex-wrap gap-1.5">
            {user.roles?.map((role) => (
                <span
                    key={role.id}
                    className="inline-flex items-center gap-1 rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2 py-1 text-[11px] font-medium text-[#d9a928]"
                >
                    {role.name}

                    {canManageRole && (
                        <button
                            type="button"
                            title={`Remove ${role.name}`}
                            onClick={() => onRemoveRole(user, role)}
                            className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded bg-red-500/10 text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
                        >
                            <X size={13} />
                        </button>
                    )}
                </span>
            ))}
        </div>
    );

    const renderSwitch = (checked, onClick, type) => (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={type}
            onClick={onClick}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                checked
                    ? type === "Active"
                        ? "bg-emerald-500"
                        : "bg-red-500"
                    : "bg-slate-600"
            }`}
        >
            <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    checked ? "left-6" : "left-1"
                }`}
            />
        </button>
    );

    const renderActions = (user) => (
        <div className="flex flex-wrap items-center gap-2">
            <ActionButton
                type="view"
                label="View"
                onClick={() => onView(user)}
            />

            <ActionButton
                type="edit"
                label="Edit"
                onClick={() => onEdit(user)}
            />

            <ActionButton
                type="manage"
                label={
                    !canManageRole || isCustomer(user)
                        ? "Can't manage role"
                        : "Manage Role"
                }
                onClick={() => onManageRole(user)}
                disabled={!canManageRole || isCustomer(user)}
            />
        </div>
    );

    return (
        <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[800px] text-left">
                    <thead>
                        <tr className="border-b border-[#292929] bg-[#111113]">
                            {["User", "Username", "Role", "Active", "Blocked", "Action"].map(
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
                        {users.map((user) => (
                            <tr
                                key={user.id}
                                className="border-b border-[#292929] transition hover:bg-white/[0.02]"
                            >
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#292929] bg-[#151517]">
                                            <UserRound size={17} className="text-slate-500" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-white">
                                                {user.full_name}
                                            </p>
                                            <p className="mt-0.5 break-all text-xs text-slate-600">
                                                {user.id}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-5 py-4 text-sm text-slate-300">
                                    @{user.username}
                                </td>

                                <td className="px-5 py-4">
                                    {renderRoles(user)}
                                </td>

                                <td className="px-5 py-4">
                                    {renderSwitch(
                                        Boolean(user.is_active),
                                        () => onToggleActive(user),
                                        "Active"
                                    )}
                                </td>

                                <td className="px-5 py-4">
                                    {renderSwitch(
                                        Boolean(user.is_block),
                                        () => onToggleBlock(user),
                                        "Blocked"
                                    )}
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        {renderActions(user)}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile & Small Tablet Cards */}
            <div className="space-y-3 p-3 md:hidden">
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="space-y-4 rounded-xl border border-[#292929] bg-[#111113] p-4"
                    >
                        {/* User Information */}
                        <div className="flex min-w-0 items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#292929] bg-[#151517]">
                                <UserRound size={18} className="text-slate-500" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="break-words text-sm font-semibold text-white">
                                    {user.full_name}
                                </p>
                                <p className="mt-1 break-all text-xs text-slate-400">
                                    @{user.username}
                                </p>
                                <p className="mt-1 break-all text-[10px] text-slate-600">
                                    ID: {user.id}
                                </p>
                            </div>
                        </div>

                        {/* Roles */}
                        <div className="border-t border-[#292929] pt-3">
                            <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                                Roles
                            </p>
                            {renderRoles(user)}
                        </div>

                        {/* Account Status */}
                        <div className="grid grid-cols-2 gap-3 border-t border-[#292929] pt-3">
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <p className="text-xs font-medium text-slate-300">
                                        Active
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {user.is_active ? "Enabled" : "Disabled"}
                                    </p>
                                </div>

                                {renderSwitch(
                                    Boolean(user.is_active),
                                    () => onToggleActive(user),
                                    "Active"
                                )}
                            </div>

                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <p className="text-xs font-medium text-slate-300">
                                        Blocked
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {user.is_block ? "Blocked" : "Not blocked"}
                                    </p>
                                </div>

                                {renderSwitch(
                                    Boolean(user.is_block),
                                    () => onToggleBlock(user),
                                    "Blocked"
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="border-t border-[#292929] pt-3">
                            <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                                Actions
                            </p>
                            {renderActions(user)}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
