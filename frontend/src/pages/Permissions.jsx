import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import Modal from "../components/common/Modal";
import DialogBox from "../components/common/DialogBox";
import Pagination from "../components/common/Pagination";

import PermissionTable from "../components/permissions/PermissionTable";
import PermissionForm from "../components/permissions/PermissionForm";

const initialPermissions = [
    {
        "id": "c3ea656c-bc71-4a59-b6c9-0f7af8455318",
        "code": "role.read",
        "name": "Read Role",
        "description": "Melihat data role",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "ee0a281a-43c4-4642-b854-6b8deff5503a",
        "code": "role.create",
        "name": "Create Role",
        "description": "Membuat role baru",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "f2a0d970-c3bd-4694-9f7f-38072b4d6562",
        "code": "role.update",
        "name": "Update Role",
        "description": "Mengubah data role",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "6cc0f4c8-961e-4c64-86f2-4c1b8113f340",
        "code": "role.status",
        "name": "Manage Role Status",
        "description": "Mengaktifkan atau menonaktifkan role",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "a51a555c-4f4d-45fc-98a3-2c59314814d9",
        "code": "permission.read",
        "name": "Read Permission",
        "description": "Melihat data permission",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "041ef7f8-60da-4be8-9888-1195ed9e5434",
        "code": "permission.manage",
        "name": "Manage Permission",
        "description": "Mengelola permission sistem",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "059d5591-815b-4e00-b620-49f6be0c8837",
        "code": "user.role.assign",
        "name": "Assign User Role",
        "description": "Memberikan role kepada user",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "5b06bb1d-6442-4418-8b5d-fa680d10e7b6",
        "code": "product.read",
        "name": "Read Product",
        "description": "Melihat daftar dan detail produk",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "23955693-b248-45de-a142-aa4b31ec5dd0",
        "code": "product.create",
        "name": "Create Product",
        "description": "Membuat produk baru",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "245d3665-1e3e-4cad-b897-5fe82d7b8ad0",
        "code": "product.update",
        "name": "Update Product",
        "description": "Mengubah data produk",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "b6849d11-38a6-4b14-873f-21ff6b3afb38",
        "code": "product.status",
        "name": "Manage Product Status",
        "description": "Mengaktifkan atau menonaktifkan produk",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "dcb86c6e-d110-425e-82d1-23a834e9721b",
        "code": "inventory.read",
        "name": "Read Inventory",
        "description": "Melihat data inventory",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "9f641c03-2992-4396-9fa5-ab66bbd85059",
        "code": "stock.adjust",
        "name": "Adjust Stock",
        "description": "Menambah atau mengurangi stok",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "34db29b6-d508-49c9-b79f-f242d20c31c2",
        "code": "stock.history.read",
        "name": "Read Stock History",
        "description": "Melihat riwayat perubahan stok",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "6ef657e3-debb-4c5e-bcbd-42c3804e42f1",
        "code": "booking.read",
        "name": "Read Booking",
        "description": "Melihat data booking",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "682a7ba5-e2fa-4aaa-86db-56b0871dcc7c",
        "code": "booking.create",
        "name": "Create Booking",
        "description": "Membuat booking",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "cc4d333a-96b8-436f-b4a3-794f15fe102c",
        "code": "booking.update",
        "name": "Update Booking",
        "description": "Mengubah data booking",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "52ce2dd5-68ed-4ca9-829e-ac546c71e875",
        "code": "booking.confirm",
        "name": "Confirm Booking",
        "description": "Mengonfirmasi booking",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "c8be08fa-0219-41c3-a803-c7a3e92651b6",
        "code": "booking.cancel",
        "name": "Cancel Booking",
        "description": "Membatalkan booking",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "70f2449f-ffc8-4e8b-8b37-1978d8558b04",
        "code": "booking.complete",
        "name": "Complete Booking",
        "description": "Menyelesaikan booking",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "765f363f-40e2-47f0-a7cc-c9efa76066b9",
        "code": "user.read",
        "name": "Read User",
        "description": "Melihat data user",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "809adf33-344f-41c0-abfd-abbbeed4ab62",
        "code": "user.create",
        "name": "Create User",
        "description": "Membuat user",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "c473eb28-efe8-4a1f-9af3-b37c98f1fb3b",
        "code": "user.update",
        "name": "Update User",
        "description": "Mengubah data user",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "bb672eb6-8efa-4864-93b0-84176582a51e",
        "code": "user.status",
        "name": "Manage User Status",
        "description": "Mengaktifkan atau menonaktifkan user",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "82dde38f-985c-4469-9476-47a52345802f",
        "code": "role.manage",
        "name": "Manage Role",
        "description": "Mengatur role dan assignment",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "a61a50c0-052a-40cd-8f34-26096f0b7cda",
        "code": "dashboard.read",
        "name": "Read Dashboard",
        "description": "Melihat dashboard",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "e70e9504-be76-4e9f-9b88-e607bb94eb9e",
        "code": "auditlog.read",
        "name": "Read Auditlog System",
        "description": "Melihat audit trail activity app",
        "created_at": "2026-11-17T11:53:12.245197Z"
    },
    {
        "id": "ad2b76e5-0bd7-40fc-b2f6-df52ea9080e2",
        "code": "dashboard.manage",
        "name": "Dashboard Management",
        "description": "Pengaturan asli secara klasik",
        "created_at": "2026-11-17T13:12:42.434085Z"
    },
    {
        "id": "22605618-18d6-41ca-a9e6-243d47bf1426",
        "code": "ngasal.edit",
        "name": "Manage Banget",
        "description": "Manage aja deh",
        "created_at": "2026-11-18T03:33:42.184686Z"
    }
];

export default function Permissions() {
    const [permissions, setPermissions] = useState(initialPermissions);

    const [search, setSearch] = useState("");
    const [moduleFilter, setModuleFilter] = useState("all");

    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");
    const [selectedPermission, setSelectedPermission] =
        useState(null);

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [permissionToDelete, setPermissionToDelete] = useState(null);

    const parsePermissionCode = (code) => {
        const parts = code.split(".");

        return {
            module: parts[0] || "-",
            action: parts.slice(1).join(".") || "-",
        };
    };

    const modules = useMemo(() => {
        return [
            ...new Set(
                permissions
                    .map((permission) => parsePermissionCode(permission.code).module)
                    .filter(Boolean)
            ),
        ];
    }, [permissions]);

    const filteredPermissions = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        return permissions.filter((permission) => {
            const { module, action } = parsePermissionCode(permission.code);

            const matchesSearch =
                !keyword ||
                permission.code
                    ?.toLowerCase()
                    .includes(keyword) ||
                permission.name
                    ?.toLowerCase()
                    .includes(keyword) ||
                permission.description
                    ?.toLowerCase()
                    .includes(keyword) ||
                module
                    ?.toLowerCase()
                    .includes(keyword) ||
                action
                    ?.toLowerCase()
                    .includes(keyword);

            const matchesModule =
                moduleFilter === "all" ||
                module === moduleFilter;

            return matchesSearch && matchesModule;
        });
    }, [permissions, search, moduleFilter]);

    const totalPages = Math.max(
        1,
        Math.ceil(
            filteredPermissions.length / itemsPerPage
        )
    );

    const paginatedPermissions =
        filteredPermissions.slice(
            (currentPage - 1) * itemsPerPage,
            currentPage * itemsPerPage
        );

    const openCreateModal = () => {
        setSelectedPermission(null);
        setModalMode("create");
        setIsModalOpen(true);
    };

    const openViewModal = (permission) => {
        setSelectedPermission(permission);
        setModalMode("view");
        setIsModalOpen(true);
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

    const handleSubmit = (payload) => {
        if (modalMode === "create") {
            const newPermission = {
                id: crypto.randomUUID(),
                code: payload.code,
                name: payload.name,
                description: payload.description,
                created_at: new Date().toISOString(),
            };

            setPermissions((prev) => [
                ...prev,
                newPermission,
            ]);
        }

        if (
            modalMode === "edit" &&
            selectedPermission
        ) {
            setPermissions((prev) =>
                prev.map((permission) =>
                    permission.id ===
                        selectedPermission.id
                        ? {
                            ...permission,
                            code: payload.code,
                            name: payload.name,
                            description: payload.description,
                        }
                        : permission
                )
            );
        }

        closeModal();
    };

    const openDeleteDialog = (permission) => {
        setPermissionToDelete(permission);
        setIsDeleteOpen(true);
    };

    const handleDelete = () => {
        if (!permissionToDelete) return;

        setPermissions((prev) =>
            prev.filter(
                (permission) =>
                    permission.id !==
                    permissionToDelete.id
            )
        );

        setPermissionToDelete(null);
        setIsDeleteOpen(false);

        const newTotalPages = Math.max(
            1,
            Math.ceil(
                (filteredPermissions.length - 1) /
                itemsPerPage
            )
        );

        if (currentPage > newTotalPages) {
            setCurrentPage(newTotalPages);
        }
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
                <PermissionTable
                    permissions={paginatedPermissions}
                    onView={openViewModal}
                    onEdit={openEditModal}
                    onDelete={openDeleteDialog}
                />
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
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
                                Permission
                            </p>

                            <p className="mt-1 text-sm font-medium text-white">
                                {
                                    selectedPermission?.name
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-600">
                                Description
                            </p>

                            <p className="mt-1 text-sm text-slate-400">
                                {
                                    selectedPermission?.description ||
                                    "-"
                                }
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                                <p className="text-xs text-slate-600">
                                    Module
                                </p>

                                <span className="mt-1 inline-flex rounded-md border border-[#292929] bg-[#111113] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                                    {
                                        selectedPermission?.module ||
                                        "-"
                                    }
                                </span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-600">
                                    Action
                                </p>

                                <span className="mt-1 inline-flex rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] font-medium text-[#d9a928]">
                                    {
                                        selectedPermission?.action ||
                                        "-"
                                    }
                                </span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-600">
                                    Status
                                </p>

                                <span
                                    className={`mt-1 inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium ${selectedPermission?.is_active
                                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                        : "border-red-500/20 bg-red-500/10 text-red-400"
                                        }`}
                                >
                                    {selectedPermission?.is_active
                                        ? "Active"
                                        : "Inactive"}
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

            {/* Delete Confirmation */}
            <DialogBox
                open={isDeleteOpen}
                onClose={() => {
                    setIsDeleteOpen(false);
                    setPermissionToDelete(
                        null
                    );
                }}
                title="Delete Permission"
                description={`Are you sure you want to delete "${permissionToDelete?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
                onConfirm={handleDelete}
            />
        </div>
    );
}