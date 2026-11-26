import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal, UserRound, X } from "lucide-react";

import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";
import Modal from "../components/common/Modal";
import Pagination from "../components/common/Pagination";
import { useAuth } from "../context/AuthContext";

const dummyUsers = [
    {
        id: "cb25ce18-1a58-48db-b728-5fc0bfca575d",
        username: "superadmin",
        full_name: "StockGuard Super Admin",
        roles: ["SUPERADMIN"],
        is_active: true,
        email: "superadmin@stockguard.local",
        phone_number: "+62 812-0000-0001",
        address: "Jakarta",
        company_name: "StockGuard",
        role_id: "role-superadmin",
    },
    {
        id: "8f2a1c44-7b91-4d2e-91f0-22a6f8b71c03",
        username: "admin",
        full_name: "StockGuard Administrator",
        roles: ["ADMIN"],
        is_active: true,
        email: "admin@stockguard.local",
        phone_number: "+62 812-0000-0002",
        address: "Jakarta",
        company_name: "StockGuard",
        role_id: "role-admin",
    },
    {
        id: "2c7e9a11-5f63-4a18-b2d7-91c4e8a62f10",
        username: "operator",
        full_name: "StockGuard Operator",
        roles: ["OPERATOR"],
        is_active: true,
        email: "operator@stockguard.local",
        phone_number: "+62 812-0000-0003",
        address: "Jakarta",
        company_name: "StockGuard",
        role_id: "role-operator",
    },
    {
        id: "4e7d8b22-31f2-45c9-a6d1-83b4e7f92a11",
        username: "inventory",
        full_name: "Inventory Manager",
        roles: ["INVENTORY_MANAGER"],
        is_active: true,
        email: "inventory@stockguard.local",
        phone_number: "+62 812-0000-0004",
        address: "Bekasi",
        company_name: "StockGuard",
        role_id: "role-inventory",
    },
    {
        id: "91a6c2e5-54d3-4f8a-b721-6c93e5d10b42",
        username: "customer",
        full_name: "StockGuard Customer",
        roles: ["CUSTOMER"],
        is_active: false,
        email: "customer@stockguard.local",
        phone_number: "+62 812-0000-0005",
        address: "Bandung",
        company_name: "Customer Company",
        role_id: "role-customer",
    },
];

const roleOptions = [
    {
        id: "role-superadmin",
        name: "SUPERADMIN",
    },
    {
        id: "role-admin",
        name: "ADMIN",
    },
    {
        id: "role-operator",
        name: "OPERATOR",
    },
    {
        id: "role-inventory",
        name: "INVENTORY_MANAGER",
    },
    {
        id: "role-customer",
        name: "CUSTOMER",
    },
];

export default function Users() {
    const { hasRole } = useAuth();

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [users, setUsers] = useState(dummyUsers);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [currentPage, setCurrentPage] = useState(1);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formMode, setFormMode] = useState("create");
    const [selectedUser, setSelectedUser] = useState(null);

    const [isViewOpen, setIsViewOpen] = useState(false);

    const itemsPerPage = 5;

    const canManageRole =
        hasRole("SUPERADMIN") || hasRole("ADMIN");

    const filteredUsers = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        return users.filter((user) => {
            const matchesSearch =
                !keyword ||
                user.full_name.toLowerCase().includes(keyword) ||
                user.username.toLowerCase().includes(keyword);

            const matchesStatus =
                statusFilter === "all" ||
                (statusFilter === "active" && user.is_active) ||
                (statusFilter === "inactive" && !user.is_active);

            return matchesSearch && matchesStatus;
        });
    }, [users, search, statusFilter]);

    const totalPages = Math.ceil(
        filteredUsers.length / itemsPerPage
    );

    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const openCreateForm = () => {
        setFormMode("create");
        setSelectedUser(null);
        setIsFormOpen(true);
    };

    const openEditForm = (user) => {
        setFormMode("edit");
        setSelectedUser(user);
        setIsFormOpen(true);
    };

    const handleView = (user) => {
        setSelectedUser(user);
        setIsViewOpen(true);
    };

    const handleToggleStatus = (user) => {
        setUsers((prev) =>
            prev.map((item) =>
                item.id === user.id
                    ? {
                        ...item,
                        is_active: !item.is_active,
                    }
                    : item
            )
        );
    };

    const handleSubmit = (payload) => {
        if (formMode === "create") {
            const role = roleOptions.find(
                (item) => item.id === payload.role_id
            );

            const newUser = {
                id: crypto.randomUUID(),
                username: payload.username,
                full_name: payload.full_name,
                roles: role ? [role.name] : [],
                is_active: true,
                ...payload,
            };

            setUsers((prev) => [newUser, ...prev]);
        } else {
            setUsers((prev) =>
                prev.map((item) =>
                    item.id === selectedUser.id
                        ? {
                            ...item,
                            ...payload,
                        }
                        : item
                )
            );
        }

        setIsFormOpen(false);
        setSelectedUser(null);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-semibold text-white">
                    Users
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage users and their access.
                </p>
            </div>

            {/* Toolbar */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {/* Search + Filter */}
                <div className="flex w-full items-center gap-3 sm:w-auto">
                    {/* Search */}
                    <div className="relative w-full sm:w-[480px]">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setCurrentPage(1);
                            }}
                            placeholder="Search users..."
                            className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                        />
                    </div>

                    {/* Filter */}
                    <div className="relative shrink-0">
                        <button
                            type="button"
                            onClick={() => setIsFilterOpen((prev) => !prev)}
                            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition ${statusFilter !== "all"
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
                                        Filter by Status
                                    </p>
                                </div>

                                <div className="p-2">
                                    {[
                                        ["all", "All"],
                                        ["active", "Active"],
                                        ["inactive", "Inactive"],
                                    ].map(([value, label]) => (
                                        <button
                                            key={value}
                                            type="button"
                                            onClick={() => {
                                                setStatusFilter(value);
                                                setCurrentPage(1);
                                                setIsFilterOpen(false);
                                            }}
                                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs transition ${statusFilter === value
                                                    ? "bg-[#5b4618]/20 text-[#d9a928]"
                                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                                }`}
                                        >
                                            <span>{label}</span>

                                            {statusFilter === value && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#d9a928]" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Add User */}
                <button
                    type="button"
                    onClick={openCreateForm}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5ba3c]"
                >
                    <Plus size={17} />
                    Add User
                </button>
            </div>

            {/* Table */}
            <div className="mt-5 overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                {paginatedUsers.length > 0 ? (
                    <UserTable
                        users={paginatedUsers}
                        onView={handleView}
                        onEdit={openEditForm}
                        onToggleStatus={handleToggleStatus}
                    />
                ) : (
                    <div className="flex min-h-[280px] flex-col items-center justify-center px-6 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#292929] bg-[#111113]">
                            <UsersRound
                                size={20}
                                className="text-slate-600"
                            />
                        </div>

                        <p className="mt-4 text-sm font-medium text-slate-400">
                            No users found
                        </p>

                        <p className="mt-1 text-xs text-slate-600">
                            Try adjusting your search or filter.
                        </p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-4 overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}

            {/* Create / Edit Modal */}
            <Modal
                open={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                title={formMode === "create" ? "Add User" : "Edit User"}
            >
                <UserForm
                    mode={formMode}
                    user={selectedUser}
                    roles={roleOptions}
                    canManageRole={canManageRole}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsFormOpen(false)}
                />
            </Modal>

            {/* View Modal */}
            <Modal
                open={isViewOpen}
                onClose={() => setIsViewOpen(false)}
                title="User Detail"
            >
                {selectedUser && (
                    <div className="space-y-6 p-6">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <DetailItem
                                label="Full Name"
                                value={selectedUser.full_name}
                            />

                            <DetailItem
                                label="Username"
                                value={`@${selectedUser.username}`}
                            />

                            <DetailItem
                                label="Email"
                                value={selectedUser.email}
                            />

                            <DetailItem
                                label="Role"
                                value={selectedUser.roles?.join(", ")}
                            />

                            <DetailItem
                                label="Phone Number"
                                value={selectedUser.phone_number}
                            />

                            <DetailItem
                                label="Company"
                                value={selectedUser.company_name}
                            />

                            <DetailItem
                                label="Status"
                                value={
                                    selectedUser.is_active
                                        ? "Active"
                                        : "Inactive"
                                }
                            />

                            <DetailItem
                                label="User ID"
                                value={selectedUser.id}
                            />
                        </div>

                        <DetailItem
                            label="Address"
                            value={selectedUser.address}
                        />

                        <div className="flex justify-end border-t border-[#292929] pt-4">
                            <button
                                type="button"
                                onClick={() => setIsViewOpen(false)}
                                className="rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#5b4618] hover:text-white"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

function DetailItem({ label, value }) {
    return (
        <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-600">
                {label}
            </p>

            <p className="mt-1 text-sm text-slate-300">
                {value || "-"}
            </p>
        </div>
    );
}