import { useEffect, useState } from "react";
import { Plus, Search, SlidersHorizontal, UsersRound, X } from "lucide-react";

import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";
import UserManageRoleForm from "../components/users/UserManageRoleForm";
import Modal from "../components/common/Modal";
import Pagination from "../components/common/Pagination";
import DialogBox from "../components/common/DialogBox";

/* Auth Level */
import { useAuth } from "../context/AuthContext";
/* Ini dimana digunakan untuk access permission saat login */
import { fetchRolesLov, fetchUsers, updateUserRole, removeUserRole } from "../services/userService";

export default function Users() {
    const { hasRole } = useAuth();

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [totalPages, setTotalPages] = useState(0);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formMode, setFormMode] = useState("create");
    const [selectedUser, setSelectedUser] = useState(null);

    const [isViewOpen, setIsViewOpen] = useState(false);
    const [isRoleFormOpen, setIsRoleFormOpen] = useState(false);

    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
        onConfirm: undefined,
        onCancel: undefined,
    });

    const canManageRole =
        hasRole("SUPERADMIN") || hasRole("ADMIN");

    console.log("Can Manage Role:", canManageRole);

    useEffect(() => {
        async function loadUsers() {
            try {
                setLoading(true);
                setError("");

                const response = await fetchUsers(currentPage, itemsPerPage, search, statusFilter);

                setUsers(response.items);
                setTotalPages(response.total_pages)

            } catch (error) {
                console.error("Failed to fetch users:", error);
                setError("Failed to load users.");
            } finally {
                setLoading(false);
            }
        }

        loadUsers();
    }, [currentPage, itemsPerPage, search, statusFilter]);

    useEffect(() => {
        async function loadRoles() {
            try {
                const response = await fetchRolesLov();
                setRoles(response);
            } catch (error) {
                console.error("Failed to fetch roles:", error);
            }
        }

        loadRoles();
    }, []);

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

    const openManageRole = (user) => {
        setSelectedUser(user);
        setIsRoleFormOpen(true);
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
            const role = role.find(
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

    const handleManageRoleSubmit = async (payload) => {
        try {
            await updateUserRole(selectedUser.id, payload);

            // Refresh user list
            const response = await fetchUsers(
                currentPage,
                itemsPerPage,
                search,
                statusFilter
            );

            setUsers(response.items);
            setTotalPages(response.total_pages);

            setIsRoleFormOpen(false);
            setSelectedUser(null);

            setDialog({
                isOpen: true,
                title: "Success to Remove Role",
                message: `${role.name} successfully assigned from ${user.full_name}.`,
                type: "success",
                onConfirm: () => setDialog((prev) => ({
                    ...prev,
                    isOpen: false,
                })),
            });

        } catch (error) {
            setDialog({
                isOpen: true,
                title: "Failed to Remove Role",
                message: error.response?.data?.detail || error.message,
                type: "error",
                onConfirm: () => setDialog((prev) => ({
                    ...prev,
                    isOpen: false,
                })),
            });
        }
    };

    const handleRemoveRole = (user, role) => {
        setDialog({
            isOpen: true,
            title: "Remove User Role",
            message: `Are you sure you want to remove ${role.name} from ${user.full_name}?`,
            type: "confirm",
            onConfirm: () => confirmRemoveRole(user, role),
            onCancel: () => setDialog((prev) => ({
                ...prev,
                isOpen: false,
            })),
        });
    };

    const confirmRemoveRole = async (user, role) => {
        try {
            await removeUserRole(user.id, role.id);

            const response = await fetchUsers(
                currentPage,
                itemsPerPage,
                search,
                statusFilter
            );

            setUsers(response.items);
            setTotalPages(response.total_pages);

            setDialog({
                isOpen: true,
                title: "Success",
                message: `${role.name} successfully removed from ${user.full_name}.`,
                type: "success",
                onConfirm: () => setDialog((prev) => ({
                    ...prev,
                    isOpen: false,
                })),
            });

        } catch (error) {
            setDialog({
                isOpen: true,
                title: "Failed to Remove Role",
                message: error.response?.data?.detail || error.message,
                type: "error",
                onConfirm: () => setDialog((prev) => ({
                    ...prev,
                    isOpen: false,
                })),
            });
        }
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
                {loading ? (
                    <div className="flex min-h-[280px] items-center justify-center">
                        <p className="text-sm text-slate-400">
                            Loading users...
                        </p>
                    </div>
                ) : error ? (
                    <div className="flex min-h-[280px] items-center justify-center">
                        <p className="text-sm text-red-400">
                            {error}
                        </p>
                    </div>
                ) : users.length > 0 ? (
                    <UserTable
                        users={users}
                        onView={handleView}
                        onEdit={openEditForm}
                        onToggleStatus={handleToggleStatus}
                        onManageRole={openManageRole}
                        onRemoveRole={handleRemoveRole}
                        canManageRole={canManageRole}
                    />
                ) : (
                    <div className="flex min-h-[280px] items-center justify-center">
                        <p className="text-sm text-slate-400">
                            No users found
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
                    roles={roles}
                    canManageRole={canManageRole}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsFormOpen(false)}
                />
            </Modal>

            {/* Manage Role Modal */}
            <Modal
                open={isRoleFormOpen}
                onClose={() => setIsRoleFormOpen(false)}
                title="Manage User Role"
            >
                {selectedUser && (
                    <UserManageRoleForm
                        user={selectedUser}
                        roles={roles}
                        onSubmit={handleManageRoleSubmit}
                        onCancel={() => setIsRoleFormOpen(false)}
                    />
                )}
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