import { useState } from "react";

export default function UserManageRoleForm({
    user,
    roles = [],
    onSubmit,
    onCancel,
}) {
    const [roleId, setRoleId] = useState("");
    const [reason, setReason] = useState("");

    return (
        <form onSubmit={(event) => {
            event.preventDefault();
            onSubmit({
                role_id: roleId,
                reason: reason.trim() || null,
            });
        }}>
            <div className="space-y-5 p-4 sm:p-6">
                <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-400">
                        User
                    </label>

                    <input
                        type="text"
                        value={`${user?.full_name} (@${user?.username})`}
                        disabled
                        className="w-full min-w-0 rounded-lg border border-[#292929] bg-[#0d0d0e] px-3.5 py-2.5 text-sm text-slate-500"
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-400">
                        Current Roles
                    </label>

                    <div className="flex flex-wrap gap-2">
                        {user?.roles?.map((role) => (
                            <span
                                key={role.id}
                                className="rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2 py-1 text-xs text-[#d9a928]"
                            >
                                {role.name}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-400">
                        Assign New Role
                    </label>

                    <select
                        value={roleId}
                        onChange={(event) => setRoleId(event.target.value)}
                        required
                        className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3.5 py-2.5 text-sm text-white"
                    >
                        <option value="">Select role</option>

                        {roles.map((role) => (
                            <option key={role.id} value={role.id}>
                                {role.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-400">
                        Reason
                    </label>

                    <textarea
                        value={reason}
                        onChange={(event) => setReason(event.target.value)}
                        rows={3}
                        placeholder="Enter assignment reason (if required)"
                        className="w-full resize-none rounded-lg border border-[#292929] bg-[#0d0d0e] px-3.5 py-2.5 text-sm text-white"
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
                    disabled={!roleId}
                    className="w-full rounded-lg bg-[#d9a928] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5ba3c] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                    Assign Role
                </button>
            </div>
        </form>
    );
}