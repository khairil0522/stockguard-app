
import { useEffect, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import Modal from "../components/common/Modal";
import DialogBox from "../components/common/DialogBox";
import Pagination from "../components/common/Pagination";

import RoleTable from "../components/roles/RoleTable";
import RoleForm from "../components/roles/RoleForm";

import {
    fetchRoles,
    fetchRoleDetail,
    createRole,
    updateRole,
    deleteRole,
} from "../services/roleService";

export default function Roles() {
    const [roles, setRoles] = useState([]);

    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [loading, setLoading] = useState(false);
    const [reload, setReload] = useState(0);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");
    const [selectedRole, setSelectedRole] = useState(null);

    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
        onConfirm: null,
    });

    // Load Roles
    useEffect(() => {
        const loadRoles = async () => {
            try {
                setLoading(true);

                const response = await fetchRoles(
                    currentPage,
                    itemsPerPage,
                    search,
                    typeFilter
                );

                setRoles(response.items);
                setTotalPages(response.total_pages);
                setTotal(response.total);
            } catch (error) {
                console.error("Failed to fetch roles:", error);

                setDialog({
                    isOpen: true,
                    title: "Failed to Load Roles",
                    message:
                        error.response?.data?.detail ||
                        "Failed to retrieve role data.",
                    type: "error",
                    onConfirm: () => closeDialog(),
                });
            } finally {
                setLoading(false);
            }
        };

        loadRoles();
    }, [currentPage, search, typeFilter, reload]);

    // Dialog
    const closeDialog = () => {
        setDialog({
            isOpen: false,
            title: "",
            message: "",
            type: "info",
            onConfirm: null,
        });
    };

    const showSuccess = (title, message) => {
        setDialog({
            isOpen: true,
            title,
            message,
            type: "success",
            onConfirm: closeDialog,
        });
    };

    const showError = (title, message) => {
        setDialog({
            isOpen: true,
            title,
            message,
            type: "error",
            onConfirm: closeDialog,
        });
    };

    // Search & Filter
    const handleSearchChange = (event) => {
        setSearch(event.target.value);
        setCurrentPage(1);
    };

    const handleFilterChange = (value) => {
        setTypeFilter(value);
        setCurrentPage(1);
        setIsFilterOpen(false);
    };

    // Modal
    const openCreateModal = () => {
        setSelectedRole(null);
        setModalMode("create");
        setIsModalOpen(true);
    };

    const openViewModal = async (role) => {
        try {
            const detail = await fetchRoleDetail(role.id);

            setSelectedRole(detail);
            setModalMode("view");
            setIsModalOpen(true);
        } catch (error) {
            console.error("Failed to fetch role detail:", error);

            showError(
                "Failed to Load Role",
                error.response?.data?.detail ||
                "Failed to retrieve role details."
            );
        }
    };

    const openEditModal = (role) => {
        if (role.is_system) return;

        setSelectedRole(role);
        setModalMode("edit");
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedRole(null);
    };

    // Create & Update
    const handleSubmit = async (payload) => {
        try {
            if (modalMode === "create") {
                await createRole(payload);

                closeModal();
                setCurrentPage(1);
                setReload((prev) => prev + 1);

                showSuccess(
                    "Role Created",
                    "Role berhasil dibuat."
                );
            }

            if (modalMode === "edit" && selectedRole) {
                if (selectedRole.is_system) return;

                await updateRole(selectedRole.id, payload);

                closeModal();
                setReload((prev) => prev + 1);

                showSuccess(
                    "Role Updated",
                    "Role berhasil diperbarui."
                );
            }
        } catch (error) {
            console.error("Failed to save role:", error);

            showError(
                modalMode === "create"
                    ? "Create Role Failed"
                    : "Update Role Failed",
                error.response?.data?.detail ||
                "Failed to save role."
            );
        }
    };

    // Delete
    const openDeleteDialog = (role) => {
        if (role.is_system) return;

        setDialog({
            isOpen: true,
            title: "Delete Role",
            message: `Are you sure you want to permanently delete "${role.name}"?`,
            type: "confirm",
            onConfirm: async () => {
                try {
                    await deleteRole(role.id);

                    setReload((prev) => prev + 1);

                    setDialog({
                        isOpen: true,
                        title: "Role Deleted",
                        message: "Role berhasil dihapus.",
                        type: "success",
                        onConfirm: () => {
                            setDialog((prev) => ({
                                ...prev,
                                isOpen: false,
                            }));
                        },
                    });
                } catch (error) {
                    setDialog({
                        isOpen: true,
                        title: "Delete Role Failed",
                        message:
                            error.response?.data?.detail ||
                            "Role could not be deleted.",
                        type: "error",
                        onConfirm: () => {
                            setDialog((prev) => ({
                                ...prev,
                                isOpen: false,
                            }));
                        },
                    });
                }
            },
            onCancel: () => {
                setDialog((prev) => ({
                    ...prev,
                    isOpen: false,
                }));
            },
        });
    };

    const handleDelete = async () => {
        if (!roleToDelete || roleToDelete.is_system) return;

        try {
            await deleteRole(roleToDelete.id);

            setRoleToDelete(null);
            closeDialog();

            setReload((prev) => prev + 1);

            showSuccess(
                "Role Deleted",
                "Role berhasil dihapus."
            );
        } catch (error) {
            console.error("Failed to delete role:", error);

            setRoleToDelete(null);

            showError(
                "Delete Role Failed",
                error.response?.data?.detail ||
                "Role could not be deleted."
            );
        }
    };

    return (
        <div className="space-y-6 p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div>
                <h1 className="text-xl font-semibold text-white">
                    Roles
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage system and custom roles.
                </p>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex flex-1 flex-col gap-3 sm:flex-row">

                    {/* Search */}
                    <div className="relative w-full sm:max-w-sm">
                        <Search
                            size={15}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={handleSearchChange}
                            placeholder="Search roles..."
                            className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] py-2.5 pl-10 pr-3.5 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-[#5b4618]"
                        />
                    </div>

                    {/* Filter */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setIsFilterOpen((prev) => !prev)
                            }
                            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition ${typeFilter !== "all"
                                ? "border-[#5b4618] bg-[#5b4618]/20 text-[#d9a928]"
                                : "border-[#292929] bg-[#0d0d0e] text-slate-500 hover:text-slate-300"
                                }`}
                        >
                            <SlidersHorizontal size={14} />
                            Filter
                        </button>

                        {isFilterOpen && (
                            <div className="absolute left-0 z-30 mt-2 w-48 overflow-hidden rounded-xl border border-[#292929] bg-[#111113] shadow-xl">

                                <div className="border-b border-[#292929] px-4 py-3">
                                    <p className="text-xs font-medium text-slate-300">
                                        Filter by Type
                                    </p>
                                </div>

                                <div className="p-2">
                                    {[
                                        ["all", "All"],
                                        ["system", "System"],
                                        ["custom", "Custom"],
                                    ].map(([value, label]) => (
                                        <button
                                            key={value}
                                            type="button"
                                            onClick={() =>
                                                handleFilterChange(value)
                                            }
                                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs transition ${typeFilter === value
                                                ? "bg-[#5b4618]/20 text-[#d9a928]"
                                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                                                }`}
                                        >
                                            <span>{label}</span>

                                            {typeFilter === value && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#d9a928]" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Add Role */}
                <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-[#e5ba3c]"
                >
                    <Plus size={15} />
                    Add Role
                </button>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">

                {loading ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                        Loading roles...
                    </div>
                ) : roles.length === 0 ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                        No roles found.
                    </div>
                ) : (
                    <RoleTable
                        roles={roles}
                        onView={openViewModal}
                        onEdit={openEditModal}
                        onDelete={openDeleteDialog}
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

            {/* Role Modal */}
            <Modal
                open={isModalOpen}
                onClose={closeModal}
                title={
                    modalMode === "create"
                        ? "Add Role"
                        : modalMode === "edit"
                            ? "Edit Role"
                            : "Role Details"
                }
            >
                {modalMode === "view" ? (
                    <div className="space-y-6 p-6">

                        <div>
                            <p className="text-xs text-slate-600">
                                Role
                            </p>

                            <p className="mt-1 text-sm font-medium text-white">
                                {selectedRole?.name}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-600">
                                Description
                            </p>

                            <p className="mt-1 text-sm text-slate-400">
                                {selectedRole?.description || "-"}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-xs text-slate-600">
                                    Status
                                </p>

                                <span
                                    className={`mt-1 inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium ${selectedRole?.is_active
                                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                        : "border-red-500/20 bg-red-500/10 text-red-400"
                                        }`}
                                >
                                    {selectedRole?.is_active
                                        ? "Active"
                                        : "Inactive"}
                                </span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-600">
                                    Type
                                </p>

                                <span
                                    className={`mt-1 inline-flex rounded-md border px-2.5 py-1 text-[11px] font-medium ${selectedRole?.is_system
                                        ? "border-[#5b4618] bg-[#5b4618]/20 text-[#d9a928]"
                                        : "border-[#292929] bg-[#111113] text-slate-400"
                                        }`}
                                >
                                    {selectedRole?.is_system
                                        ? "System"
                                        : "Custom"}
                                </span>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs text-slate-600">
                                Role ID
                            </p>

                            <p className="mt-1 break-all text-xs text-slate-500">
                                {selectedRole?.id}
                            </p>
                        </div>

                        <div className="flex flex-col-reverse border-t border-[#292929] pt-5 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="w-full rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-xs font-medium text-slate-400 transition hover:text-white sm:w-auto"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                ) : (
                    <RoleForm
                        mode={modalMode}
                        role={selectedRole}
                        onSubmit={handleSubmit}
                        onCancel={closeModal}
                    />
                )}
            </Modal>

            {/* Dialog */}
            <DialogBox
                isOpen={dialog.isOpen}
                title={dialog.title}
                message={dialog.message}
                type={dialog.type}
                onConfirm={dialog.onConfirm}
                onCancel={dialog.onCancel}
            />

        </div>
    );
}
