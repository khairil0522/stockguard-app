import { useEffect, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import Modal from "../components/common/Modal";
import DialogBox from "../components/common/DialogBox";
import Pagination from "../components/common/Pagination";

import PermissionTable from "../components/permissions/PermissionTable";
import PermissionForm from "../components/permissions/PermissionForm";
import { fetchPermissions, fetchPermissionDetail, fetchPermissionModules, createPermission, updatePermission, deletePermission } from "../services/permissionService";

export default function Permissions() {
    const [permissions, setPermissions] = useState([]);
    const [modules, setModules] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(false);
    const [total, setTotal] = useState(0);
    const [reload, setReload] = useState(0);

    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
        onConfirm: null,
        onCancel: null,
    });

    const [search, setSearch] = useState("");
    const [moduleFilter, setModuleFilter] = useState("all");

    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");
    const [selectedPermission, setSelectedPermission] =
        useState(null);

    const parsePermissionCode = (code) => {
        const parts = code.split(".");

        return {
            module: parts[0] || "-",
            action: parts.slice(1).join(".") || "-",
        };
    };

    useEffect(() => {
        const loadPermissions = async () => {
            setLoading(true);

            try {
                const data = await fetchPermissions(
                    currentPage,
                    itemsPerPage,
                    search,
                    moduleFilter
                );

                setPermissions(data.items);
                setTotalPages(data.total_pages);
                setTotal(data.total);
            } catch (error) {
                console.error("Failed to fetch permissions:", error);
            } finally {
                setLoading(false);
            }
        };

        loadPermissions();
    }, [currentPage, search, moduleFilter, reload]);

    useEffect(() => {
        const loadModules = async () => {
            try {
                const data = await fetchPermissionModules();
                setModules(data);
            } catch (error) {
                console.error("Failed to fetch permission modules:", error);
            }
        };

        loadModules();
    }, []);

    const openCreateModal = () => {
        setSelectedPermission(null);
        setModalMode("create");
        setIsModalOpen(true);
    };

    const openViewModal = async (permission) => {
        try {
            const detail = await fetchPermissionDetail(permission.id);

            setSelectedPermission(detail);
            setModalMode("view");
            setIsModalOpen(true);
        } catch (error) {
            console.error("Failed to fetch permission detail:", error);
        }
    };

    const openEditModal = (permission) => {
        setSelectedPermission(permission);
        setModalMode("edit");
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedPermission(null);
    };

    const handleSubmit = async (payload) => {
        try {
            if (modalMode === "create") {
                await createPermission(payload);

                closeModal();
                setReload((prev) => prev + 1);

                setDialog({
                    isOpen: true,
                    title: "Permission Created",
                    message: "Permission berhasil dibuat.",
                    type: "success",
                });
            }

            if (modalMode === "edit" && selectedPermission) {
                await updatePermission(selectedPermission.id, {
                    name: payload.name,
                    description: payload.description,
                });

                closeModal();
                setReload((prev) => prev + 1);

                setDialog({
                    isOpen: true,
                    title: "Permission Updated",
                    message: "Permission berhasil diperbarui.",
                    type: "success",
                });
            }
        } catch (error) {
            console.error("Failed to save permission:", error);

            setDialog({
                isOpen: true,
                title: modalMode === "create"
                    ? "Create Permission Failed"
                    : "Update Permission Failed",
                message:
                    error.response?.data?.detail ||
                    "Permission could not be saved.",
                type: "error",
            });
        }
    };

    const openDeleteDialog = (permission) => {
        setDialog({
            isOpen: true,
            title: "Delete Permission",
            message: `Are you sure you want to permanently delete "${permission.name}"?`,
            type: "confirm",
            onConfirm: async () => {
                try {
                    await deletePermission(permission.id);

                    setReload((prev) => prev + 1);

                    setDialog({
                        isOpen: true,
                        title: "Permission Deleted",
                        message: "Permission berhasil dihapus.",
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
                        title: "Delete Permission Failed",
                        message:
                            error.response?.data?.detail ||
                            "Permission could not be deleted.",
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

    const handleSearchChange = (event) => {
        setSearch(event.target.value);
        setCurrentPage(1);
    };

    const handleFilterChange = (value) => {
        setModuleFilter(value);
        setCurrentPage(1);
        setIsFilterOpen(false);
    };

    const permissionDetails = selectedPermission
        ? parsePermissionCode(selectedPermission.code)
        : { module: "-", action: "-" };

    return (
        <div className="space-y-6 p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div>
                <h1 className="text-xl font-semibold text-white">
                    Permissions
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage permissions used by the RBAC system.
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
                            placeholder="Search permissions..."
                            className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] py-2.5 pl-10 pr-3.5 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-[#5b4618]"
                        />
                    </div>

                    {/* Filter */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setIsFilterOpen(
                                    (prev) => !prev
                                )
                            }
                            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition ${moduleFilter !== "all"
                                ? "border-[#5b4618] bg-[#5b4618]/20 text-[#d9a928]"
                                : "border-[#292929] bg-[#0d0d0e] text-slate-500 hover:text-slate-300"
                                }`}
                        >
                            <SlidersHorizontal size={14} />
                            Filter
                        </button>

                        {isFilterOpen && (
                            <div className="absolute left-0 z-30 mt-2 w-52 overflow-hidden rounded-xl border border-[#292929] bg-[#111113] shadow-xl">
                                <div className="border-b border-[#292929] px-4 py-3">
                                    <p className="text-xs font-medium text-slate-300">
                                        Filter by Module
                                    </p>
                                </div>

                                <div className="max-h-64 overflow-y-auto p-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleFilterChange(
                                                "all"
                                            )
                                        }
                                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs transition ${moduleFilter ===
                                            "all"
                                            ? "bg-[#5b4618]/20 text-[#d9a928]"
                                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        <span>All Modules</span>

                                        {moduleFilter ===
                                            "all" && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#d9a928]" />
                                            )}
                                    </button>

                                    {modules.map(
                                        (module) => (
                                            <button
                                                key={module}
                                                type="button"
                                                onClick={() =>
                                                    handleFilterChange(
                                                        module
                                                    )
                                                }
                                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs transition ${moduleFilter ===
                                                    module
                                                    ? "bg-[#5b4618]/20 text-[#d9a928]"
                                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                                    }`}
                                            >
                                                <span>
                                                    {
                                                        module
                                                    }
                                                </span>

                                                {moduleFilter ===
                                                    module && (
                                                        <span className="h-1.5 w-1.5 rounded-full bg-[#d9a928]" />
                                                    )}
                                            </button>
                                        )
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Add Permission */}
                <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-[#e5ba3c]"
                >
                    <Plus size={15} />
                    Add Permission
                </button>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                {loading ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                        Loading permissions...
                    </div>
                ) : permissions.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                        No permissions found.
                    </div>
                ) : (
                    <PermissionTable
                        permissions={permissions}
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

            {/* Permission Modal */}
            <Modal
                open={isModalOpen}
                onClose={closeModal}
                title={
                    modalMode === "create"
                        ? "Add Permission"
                        : modalMode === "edit"
                            ? "Edit Permission"
                            : "Permission Details"
                }
            >
                {modalMode === "view" ? (
                    <div className="space-y-6 p-6">
                        <div>
                            <p className="text-xs text-slate-600">
                                Permission Code
                            </p>
                            <p className="mt-1 text-sm text-white">
                                {selectedPermission?.code}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-600">
                                Permission
                            </p>

                            <p className="mt-1 text-sm font-medium text-white">
                                {selectedPermission?.name}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-xs text-slate-600">
                                    Module
                                </p>

                                <span className="mt-1 inline-flex rounded-md border border-[#292929] bg-[#111113] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                                    {permissionDetails.module}
                                </span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-600">
                                    Action
                                </p>

                                <span className="mt-1 inline-flex rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] font-medium text-[#d9a928]">
                                    {permissionDetails.action}
                                </span>
                            </div>

                        </div>

                        <div>
                            <p className="text-xs text-slate-600">
                                Permission ID
                            </p>

                            <p className="mt-1 break-all text-xs text-slate-500">
                                {
                                    selectedPermission?.id
                                }
                            </p>
                        </div>

                        <div className="flex justify-end border-t border-[#292929] pt-5">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-xs font-medium text-slate-400 transition hover:text-white"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                ) : (
                    <PermissionForm
                        mode={modalMode}
                        permission={
                            selectedPermission
                        }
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
                onConfirm={
                    dialog.onConfirm ??
                    (() => {
                        setDialog((prev) => ({
                            ...prev,
                            isOpen: false,
                        }));
                    })
                }
                onCancel={dialog.onCancel}
            />
        </div>
    );
}