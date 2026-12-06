import { useEffect, useMemo, useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Search,
} from "lucide-react";

export default function RolePermissionForm({
    role = null,
    permissions = [],
    onSubmit,
    onCancel,
    isSaving = false,
    saveError = "",
}) {
    const [items, setItems] = useState([]);
    const [selectedAvailable, setSelectedAvailable] = useState([]);
    const [selectedAssigned, setSelectedAssigned] = useState([]);
    const [availableSearch, setAvailableSearch] = useState("");
    const [assignedSearch, setAssignedSearch] = useState("");

    useEffect(() => {
        setItems(
            permissions.map((permission) => ({
                ...permission,
                assigned: Boolean(permission.assigned),
            }))
        );

        setSelectedAvailable([]);
        setSelectedAssigned([]);
    }, [permissions]);

    const availablePermissions = useMemo(() => {
        const keyword = availableSearch.toLowerCase().trim();

        return items.filter((permission) => {
            if (permission.assigned) {
                return false;
            }

            if (!keyword) {
                return true;
            }

            return permission.permission_code
                ?.toLowerCase()
                .includes(keyword);
        });
    }, [items, availableSearch]);

    const assignedPermissions = useMemo(() => {
        const keyword = assignedSearch.toLowerCase().trim();

        return items.filter((permission) => {
            if (!permission.assigned) {
                return false;
            }

            if (!keyword) {
                return true;
            }

            return permission.permission_code
                ?.toLowerCase()
                .includes(keyword);
        });
    }, [items, assignedSearch]);

    const toggleSelection = (permissionId, side) => {
        const setter =
            side === "available"
                ? setSelectedAvailable
                : setSelectedAssigned;

        setter((prev) =>
            prev.includes(permissionId)
                ? prev.filter((id) => id !== permissionId)
                : [...prev, permissionId]
        );
    };

    const moveSelectedToAssigned = () => {
        if (selectedAvailable.length === 0) {
            return;
        }

        setItems((prev) =>
            prev.map((permission) =>
                selectedAvailable.includes(permission.permission_id)
                    ? {
                        ...permission,
                        assigned: true,
                    }
                    : permission
            )
        );

        setSelectedAvailable([]);
    };

    const moveAllToAssigned = () => {
        setItems((prev) =>
            prev.map((permission) => ({
                ...permission,
                assigned: true,
            }))
        );

        setSelectedAvailable([]);
    };

    const moveSelectedToAvailable = () => {
        if (selectedAssigned.length === 0) {
            return;
        }

        setItems((prev) =>
            prev.map((permission) =>
                selectedAssigned.includes(permission.permission_id)
                    ? {
                        ...permission,
                        assigned: false,
                    }
                    : permission
            )
        );

        setSelectedAssigned([]);
    };

    const moveAllToAvailable = () => {
        setItems((prev) =>
            prev.map((permission) => ({
                ...permission,
                assigned: false,
            }))
        );

        setSelectedAssigned([]);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        onSubmit({
            role_id: role?.id,
            permissions: items.map((permission) => ({
                permission_id: permission.permission_id,
                permission_code: permission.permission_code,
                assigned: permission.assigned,
            })),
        });
    };

    const inputClass =
        "w-full rounded-lg border border-[#292929] bg-[#111113] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#d9a928]";

    const listItemClass =
        "flex w-full items-center gap-3 rounded-lg border border-[#292929] bg-[#111113] px-3 py-2.5 text-left transition hover:border-[#5b4618] hover:bg-[#151517]";

    const transferButtonClass =
        "flex h-9 w-9 items-center justify-center rounded-lg border border-[#292929] bg-[#111113] text-slate-500 transition hover:border-[#5b4618] hover:bg-[#151517] hover:text-[#d9a928] disabled:cursor-not-allowed disabled:opacity-30";

    return (
        <form onSubmit={handleSubmit} className="space-y-6 p-6">
            {/* Role */}
            <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400">
                    Role
                </label>

                <div className="rounded-lg border border-[#292929] bg-[#111113] px-3.5 py-3">
                    <p className="text-sm font-medium text-white">
                        {role?.name || "-"}
                    </p>

                    <p className="mt-0.5 text-xs text-slate-600">
                        {role?.description || "Role permissions"}
                    </p>
                </div>
            </div>

            {/* Permission Assignment */}
            <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr]">
                {/* Available Permissions */}
                <div className="rounded-xl border border-[#292929] bg-[#0d0d0e]">
                    <div className="border-b border-[#292929] px-4 py-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-white">
                                    Available Permissions
                                </p>

                                <p className="mt-0.5 text-xs text-slate-600">
                                    Permissions available for this role
                                </p>
                            </div>

                            <span className="rounded-full border border-[#292929] bg-[#111113] px-2.5 py-1 text-[11px] text-slate-400">
                                {availablePermissions.length}
                            </span>
                        </div>

                        <div className="relative mt-3">
                            <Search
                                size={15}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
                            />

                            <input
                                type="text"
                                value={availableSearch}
                                onChange={(event) =>
                                    setAvailableSearch(event.target.value)
                                }
                                placeholder="Search permission..."
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div className="max-h-80 space-y-2 overflow-y-auto p-3">
                        {availablePermissions.length > 0 ? (
                            availablePermissions.map((permission) => {
                                const selected =
                                    selectedAvailable.includes(
                                        permission.permission_id
                                    );

                                return (
                                    <label
                                        key={permission.permission_id}
                                        className={`${listItemClass} ${selected
                                            ? "border-[#5b4618] bg-[#5b4618]/10"
                                            : ""
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selected}
                                            onChange={() =>
                                                toggleSelection(
                                                    permission.permission_id,
                                                    "available"
                                                )
                                            }
                                            className={`
                                                appearance-none
                                                w-5 h-5 shrink-0
                                                rounded-md
                                                border
                                                cursor-pointer
                                                transition-all duration-200 ease-in-out
                                                ${
                                                    selected
                                                        ? permission.assigned
                                                            ? "bg-rose-500/80 border-rose-400"
                                                            : "bg-emerald-500/80 border-emerald-400"
                                                        : "bg-slate-900 border-slate-600 hover:border-slate-400"
                                                }
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                ${
                                                    permission.assigned
                                                        ? "focus-visible:ring-rose-500/30"
                                                        : "focus-visible:ring-emerald-500/30"
                                                }
                                            `}
                                        />

                                        <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-medium text-white">
                                                {permission.permission_code}
                                            </span>

                                            {permission.permission_name && (
                                                <span className="mt-0.5 block text-xs text-slate-600">
                                                    {
                                                        permission.permission_name
                                                    }
                                                </span>
                                            )}
                                        </span>
                                    </label>
                                );
                            })
                        ) : (
                            <div className="py-10 text-center">
                                <p className="text-sm text-slate-600">
                                    No available permissions
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Transfer Controls */}
                <div className="flex flex-row items-center justify-center gap-2 lg:flex-col">
                    <button
                        type="button"
                        onClick={moveSelectedToAssigned}
                        disabled={selectedAvailable.length === 0}
                        className={transferButtonClass}
                        title="Assign selected"
                    >
                        <ChevronRight size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={moveAllToAssigned}
                        disabled={availablePermissions.length === 0}
                        className={transferButtonClass}
                        title="Assign all"
                    >
                        <ChevronsRight size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={moveSelectedToAvailable}
                        disabled={selectedAssigned.length === 0}
                        className={transferButtonClass}
                        title="Remove selected"
                    >
                        <ChevronLeft size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={moveAllToAvailable}
                        disabled={assignedPermissions.length === 0}
                        className={transferButtonClass}
                        title="Remove all"
                    >
                        <ChevronsLeft size={17} />
                    </button>
                </div>

                {/* Assigned Permissions */}
                <div className="rounded-xl border border-[#5b4618] bg-[#0d0d0e]">
                    <div className="border-b border-[#292929] px-4 py-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-white">
                                    Assigned Permissions
                                </p>

                                <p className="mt-0.5 text-xs text-slate-600">
                                    Permissions assigned to this role
                                </p>
                            </div>

                            <span className="rounded-full border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] text-[#d9a928]">
                                {assignedPermissions.length}
                            </span>
                        </div>

                        <div className="relative mt-3">
                            <Search
                                size={15}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
                            />

                            <input
                                type="text"
                                value={assignedSearch}
                                onChange={(event) =>
                                    setAssignedSearch(event.target.value)
                                }
                                placeholder="Search permission..."
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div className="max-h-80 space-y-2 overflow-y-auto p-3">
                        {assignedPermissions.length > 0 ? (
                            assignedPermissions.map((permission) => {
                                const selected =
                                    selectedAssigned.includes(
                                        permission.permission_id
                                    );

                                return (
                                    <label
                                        key={permission.permission_id}
                                        className={`${listItemClass} ${selected
                                            ? "border-[#5b4618] bg-[#5b4618]/10"
                                            : ""
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selected}
                                            onChange={() =>
                                                toggleSelection(
                                                    permission.permission_id,
                                                    "assigned"
                                                )
                                            }
                                            className={`
                                                appearance-none
                                                w-5 h-5 shrink-0
                                                rounded-md
                                                border
                                                cursor-pointer
                                                transition-all duration-200 ease-in-out
                                                ${
                                                    selected
                                                        ? permission.assigned
                                                            ? "bg-rose-500/80 border-rose-400"
                                                            : "bg-emerald-500/80 border-emerald-400"
                                                        : "bg-slate-900 border-slate-600 hover:border-slate-400"
                                                }
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                ${
                                                    permission.assigned
                                                        ? "focus-visible:ring-rose-500/30"
                                                        : "focus-visible:ring-emerald-500/30"
                                                }
                                            `}
                                        />

                                        <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-medium text-white">
                                                {permission.permission_code}
                                            </span>

                                            {permission.permission_name && (
                                                <span className="mt-0.5 block text-xs text-slate-600">
                                                    {
                                                        permission.permission_name
                                                    }
                                                </span>
                                            )}
                                        </span>
                                    </label>
                                );
                            })
                        ) : (
                            <div className="py-10 text-center">
                                <p className="text-sm text-slate-600">
                                    No permissions assigned
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Summary */}
            <div className="flex items-center justify-between rounded-lg border border-[#292929] bg-[#111113] px-4 py-3">
                <p className="text-xs text-slate-500">
                    {items.filter((permission) => permission.assigned).length}{" "}
                    of {items.length} permissions assigned
                </p>

                <div className="text-xs text-slate-600">
                    Select permissions and use the controls to assign or remove
                    them.
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t border-[#292929] pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#5b4618] hover:text-white"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSaving}
                    className="rounded-lg bg-[#d9a928] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5ba3c] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSaving ? "Saving..." : "Save Permissions"}
                </button>
            </div>
            {saveError && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {saveError}
                </p>
            )}
        </form>
    );
}