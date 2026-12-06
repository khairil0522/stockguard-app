import { UserRound, X } from "lucide-react";
import ActionButton from "../common/ActionButton";

export default function UserTable({ users = [], onView, onEdit, onToggleStatus, onManageRole, onRemoveRole, canManageRole, }) {
    const renderRoles = (user) => {
        console.log("User:", user.full_name);
        console.log("Roles:", user.roles);
        return (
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
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
                <thead>
                    <tr className="border-b border-[#292929] bg-[#111113]">
                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            User
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Username
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Role
                        </th>

                        <th className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                            Status
                        </th>

                        <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-slate-500">
                            Action
                        </th>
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
                                        <UserRound
                                            size={17}
                                            className="text-slate-500"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium text-white">
                                            {user.full_name}
                                        </p>

                                        <p className="mt-0.5 text-xs text-slate-600">
                                            {user.id}
                                        </p>
                                    </div>
                                </div>
                            </td>

                            <td className="px-5 py-4">
                                <span className="text-sm text-slate-300">
                                    @{user.username}
                                </span>
                            </td>

                            <td className="px-5 py-4">
                                {renderRoles(user)}
                            </td>

                            <td className="px-5 py-4">
                                <span
                                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${user.is_active
                                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                        : "border-red-500/20 bg-red-500/10 text-red-400"
                                        }`}
                                >
                                    {user.is_active ? "Active" : "Inactive"}
                                </span>
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex items-center justify-end gap-2">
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
                                            !canManageRole || user.roles?.some(
                                                (role) => role.name === "CUSTOMER"
                                            )
                                                ? "Can't manage role"
                                                : "Manage Role"
                                        }
                                        onClick={() => onManageRole(user)}
                                        disabled={
                                            !canManageRole ||
                                            user.roles?.some((role) => role.name === "CUSTOMER")
                                        }
                                    />

                                    <ActionButton
                                        type={user.is_active ? "delete" : "confirm"}
                                        label={
                                            user.is_active
                                                ? "Deactivate"
                                                : "Activate"
                                        }
                                        onClick={() =>
                                            onToggleStatus(user)
                                        }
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