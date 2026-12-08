import { useEffect, useState } from "react";
import {
    Search,
    SlidersHorizontal,
} from "lucide-react";

import Modal from "../components/common/Modal";
import DialogBox from "../components/common/DialogBox";
import Pagination from "../components/common/Pagination";

import RolePermissionTable from "../components/rolepermissions/RolePermissionTable";
import RolePermissionForm from "../components/rolepermissions/RolePermissionForm";
import { fetchRolePermission, fetchRolePermissions, assignRolePermission, revokeRolePermission } from "../services/rolePermissionService";
import { getPermissionColor } from "../utils/permissionColors";

export default function RolePermissions() {
    const [roles, setRoles] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("view");
    const [selectedRole, setSelectedRole] = useState(null);

    const [rolePermissions, setRolePermissions] = useState([]);
    const [detailLoading, setDetailLoading] = useState(false);

    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

    useEffect(() => {
        const loadRoles = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetchRolePermission(
                    currentPage,
                    itemsPerPage,
                    search,
                    roleFilter
                );

                setRoles(response.items);
                setTotalPages(response.total_pages);
                setTotal(response.total);
            } catch (error) {
                console.error("Failed to fetch role permissions:", error);

                setError(
                    error.response?.data?.detail ??
                    "Failed to load role permissions."
                );
            } finally {
                setLoading(false);
            }
        };

        loadRoles();
    }, [currentPage, search, roleFilter]);

    useEffect(() => {
        if (!modalOpen || !selectedRole) {
            return;
        }

        const loadRolePermissions = async () => {
            try {
                setDetailLoading(true);

                const response = await fetchRolePermissions(
                    selectedRole.id
                );

                setRolePermissions(response);
            } catch (error) {
                console.error("Failed to fetch role permissions:", error);
                setRolePermissions([]);
            } finally {
                setDetailLoading(false);
            }
        };

        loadRolePermissions();
    }, [modalOpen, selectedRole]);

    const assignedPermissions = rolePermissions.filter(
        (permission) => permission.assigned
    );

    const permissionCount = assignedPermissions.length;

    const openViewModal = (role) => {
        setSelectedRole(role);
        setModalMode("view");
        setModalOpen(true);
    };

    const openManageModal = (role) => {
        setSelectedRole(role);
        setModalMode("manage");
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedRole(null);
    };

    const handleSearchChange = (event) => {
        setSearch(event.target.value);
        setCurrentPage(1);
    };

    const handleFilterChange = (value) => {
        setRoleFilter(value);
        setCurrentPage(1);
        setIsFilterOpen(false);
    };

    const handleSubmit = async (data) => {
        const originalAssignedIds = rolePermissions
            .filter((permission) => permission.assigned)
            .map((permission) => permission.permission_id);

        const finalAssignedIds = data.permissions
            .filter((permission) => permission.assigned)
            .map((permission) => permission.permission_id);

        // Permission baru yang akan di-assign
        const permissionIdsToAssign = finalAssignedIds.filter(
            (id) => !originalAssignedIds.includes(id)
        );

        // Permission lama yang akan di-revoke
        const permissionIdsToRevoke = originalAssignedIds.filter(
            (id) => !finalAssignedIds.includes(id)
        );

        try {
            setSaving(true);
            setSaveError("");

            // Assign hanya jika ada perubahan
            if (permissionIdsToAssign.length > 0) {
                await assignRolePermission(
                    data.role_id,
                    permissionIdsToAssign
                );
            }

            // Revoke hanya jika ada perubahan
            if (permissionIdsToRevoke.length > 0) {
                await revokeRolePermission(
                    data.role_id,
                    permissionIdsToRevoke
                );
            }

            // Ambil data terbaru setelah berhasil
            const [updatedPermissions, updatedRoles] = await Promise.all([
                fetchRolePermissions(data.role_id),
                fetchRolePermission(
                    currentPage,
                    itemsPerPage,
                    search,
                    roleFilter
                ),
            ]);

            setRolePermissions(updatedPermissions);
            setRoles(updatedRoles.items);
            setTotalPages(updatedRoles.total_pages);

            closeModal();
        } catch (error) {
            console.error("Failed to update role permissions:", error);

            setSaveError(
                error.response?.data?.detail ??
                "Failed to update role permissions."
            );

            // Sinkronkan kembali kondisi form dengan database
            try {
                const updatedPermissions = await fetchRolePermissions(
                    data.role_id
                );

                setRolePermissions(updatedPermissions);
            } catch (refreshError) {
                console.error("Failed to refresh permissions:", refreshError);
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6 p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div>
                <h1 className="text-xl font-semibold text-white">
                    Role Permissions
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage permissions assigned to each role.
                </p>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    {/* Search */}
                    <div className="relative w-full sm:max-w-sm">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={handleSearchChange}
                            placeholder="Search role..."
                            className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#d9a928]"
                        />
                    </div>

                    {/* Filter */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setIsFilterOpen((prev) => !prev)
                            }
                            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#292929] bg-[#0d0d0e] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#5b4618] hover:text-white sm:w-auto"
                        >
                            <SlidersHorizontal size={16} />
                            Filter
                        </button>

                        {isFilterOpen && (
                            <div className="absolute left-0 top-full z-20 mt-2 w-56 rounded-xl border border-[#292929] bg-[#111113] p-2 shadow-xl">
                                <button
                                    type="button"
                                    onClick={() => handleFilterChange("all")}
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${roleFilter === "all"
                                        ? "bg-[#5b4618]/20 text-[#d9a928]"
                                        : "text-slate-400 hover:bg-white/[0.03] hover:text-white"
                                        }`}
                                >
                                    All Roles
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleFilterChange("System")}
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${roleFilter === "System"
                                        ? "bg-[#5b4618]/20 text-[#d9a928]"
                                        : "text-slate-400 hover:bg-white/[0.03] hover:text-white"
                                        }`}
                                >
                                    System Roles
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleFilterChange("Custom")}
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${roleFilter === "Custom"
                                        ? "bg-[#5b4618]/20 text-[#d9a928]"
                                        : "text-slate-400 hover:bg-white/[0.03] hover:text-white"
                                        }`}
                                >
                                    Custom Roles
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                {loading ? (
                    <p className="p-6 text-center text-sm text-slate-500">
                        Loading roles...
                    </p>
                ) : error ? (
                    <p className="p-6 text-center text-sm text-red-400">
                        {error}
                    </p>
                ) : (
                    <RolePermissionTable
                        roles={roles}
                        onView={openViewModal}
                        onManage={openManageModal}
                    />
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        total={total}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}

            {/* Modal */}
            {modalOpen && selectedRole && (
                <Modal
                    open={modalOpen}
                    onClose={closeModal}
                    title={
                        modalMode === "manage"
                            ? `Manage Permissions — ${selectedRole.name}`
                            : `Role Permissions — ${selectedRole.name}`
                    }
                    maxWidth={modalMode === "manage" ? "max-w-5xl" : "max-w-3xl"}
                >
                    {modalMode === "manage" ? (
                        <RolePermissionForm
                            role={selectedRole}
                            permissions={rolePermissions}
                            onSubmit={handleSubmit}
                            onCancel={closeModal}
                            isSaving={saving}
                            saveError={saveError}
                        />
                    ) : (
                        <div className="space-y-6 p-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-lg border border-[#292929] bg-[#111113] p-4">
                                    <p className="text-xs text-slate-600">
                                        Role
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-white">
                                        {selectedRole.name}
                                    </p>
                                </div>

                                <div className="rounded-lg border border-[#292929] bg-[#111113] p-4">
                                    <p className="text-xs text-slate-600">
                                        Assigned Permissions
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-[#d9a928]">
                                        {permissionCount}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-lg border border-[#292929] bg-[#111113] p-4">
                                <p className="text-xs text-slate-600">
                                    Description
                                </p>

                                <p className="mt-1 text-sm text-slate-400">
                                    {selectedRole.description ||
                                        "-"}
                                </p>
                            </div>

                            <div className="rounded-lg border border-[#292929] bg-[#111113] p-4">
                                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                                    Assigned Permissions
                                </p>

                                {detailLoading ? (
                                    <p className="text-sm text-slate-500">
                                        Loading permissions...
                                    </p>
                                ) : assignedPermissions.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {assignedPermissions.map((permission) => (
                                            <span
                                                key={permission.permission_id}
                                                className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${getPermissionColor(permission.permission_code)}`}
                                            >
                                                {permission.permission_code}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-600">
                                        No permissions assigned.
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end pt-5">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#5b4618] hover:text-white"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    )}
                </Modal>
            )}
        </div>
    );
}