import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import Modal from "../components/common/Modal";
import DialogBox from "../components/common/DialogBox";
import Pagination from "../components/common/Pagination";

import ActionButton from "../components/common/ActionButton";
import RoleTable from "../components/roles/RoleTable";
import RoleForm from "../components/roles/RoleForm";

const initialRoles = [
    {
        id: "8f881f9d-b000-40e1-ac3f-96c63983fc41",
        name: "SUPERADMIN",
        description: "System Control",
        is_active: true,
        is_system: true,
    },
    {
        id: "4b5c7e21-2a11-4f0d-91a3-6e8b7c2d1456",
        name: "ADMIN",
        description: "System Administration",
        is_active: true,
        is_system: true,
    },
    {
        id: "6c2d9a84-73f1-4e5b-b8a2-1d6f9c3e7254",
        name: "CUSTOMER",
        description: "Customer Access",
        is_active: true,
        is_system: true,
    },
    {
        id: "a12f6c9e-54d3-4b87-91e2-7c5a8d0f3261",
        name: "OPERATOR",
        description: "Operational user",
        is_active: true,
        is_system: false,
    },
    {
        id: "b73e2d91-8f64-4a5c-a1d7-9e6b3c2f8150",
        name: "INVENTORY_MANAGER",
        description: "Inventory management access",
        is_active: true,
        is_system: false,
    },
];

export default function Roles() {
    const [roles, setRoles] = useState(initialRoles);

    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");

    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");
    const [selectedRole, setSelectedRole] = useState(null);

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [roleToDelete, setRoleToDelete] = useState(null);

    const filteredRoles = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        return roles.filter((role) => {
            const matchesSearch =
                !keyword ||
                role.name.toLowerCase().includes(keyword) ||
                role.description?.toLowerCase().includes(keyword);

            const matchesType =
                typeFilter === "all" ||
                (typeFilter === "system" && role.is_system) ||
                (typeFilter === "custom" && !role.is_system);

            return matchesSearch && matchesType;
        });
    }, [roles, search, typeFilter]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredRoles.length / itemsPerPage)
    );

    const paginatedRoles = filteredRoles.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const openCreateModal = () => {
        setSelectedRole(null);
        setModalMode("create");
        setIsModalOpen(true);
    };

    const openViewModal = (role) => {
        setSelectedRole(role);
        setModalMode("view");
        setIsModalOpen(true);
    };

    const openEditModal = (role) => {
        // Frontend protection:
        // system role tidak boleh masuk ke mode edit.
        if (role.is_system) return;

        setSelectedRole(role);
        setModalMode("edit");
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedRole(null);
    };

    const handleSubmit = (payload) => {
        if (modalMode === "create") {
            const newRole = {
                id: crypto.randomUUID(),
                name: payload.name,
                description: payload.description,
                is_active: true,

                // Frontend tidak menerima input is_system.
                // Role baru dari UI selalu dianggap custom.
                is_system: false,
            };

            setRoles((prev) => [...prev, newRole]);
        }

        if (modalMode === "edit" && selectedRole) {
            // Extra frontend protection.
            if (selectedRole.is_system) {
                return;
            }

            setRoles((prev) =>
                prev.map((role) =>
                    role.id === selectedRole.id
                        ? {
                            ...role,
                            name: payload.name,
                            description: payload.description,
                        }
                        : role
                )
            );
        }

        closeModal();
    };

    const openDeleteDialog = (role) => {
        // System role tidak boleh dihapus.
        if (role.is_system) return;

        setRoleToDelete(role);
        setIsDeleteOpen(true);
    };

    const handleDelete = () => {
        if (!roleToDelete || roleToDelete.is_system) return;

        setRoles((prev) =>
            prev.filter((role) => role.id !== roleToDelete.id)
        );

        setRoleToDelete(null);
        setIsDeleteOpen(false);

        const newTotalPages = Math.max(
            1,
            Math.ceil((filteredRoles.length - 1) / itemsPerPage)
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
        setTypeFilter(value);
        setCurrentPage(1);
        setIsFilterOpen(false);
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
                <RoleTable
                    roles={paginatedRoles}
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

                        <div className="grid grid-cols-2 gap-4">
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
                    <RoleForm
                        mode={modalMode}
                        role={selectedRole}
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
                    setRoleToDelete(null);
                }}
                title="Delete Role"
                description={`Are you sure you want to delete "${roleToDelete?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
                onConfirm={handleDelete}
            />
        </div>
    );
}