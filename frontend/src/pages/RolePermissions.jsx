import { useMemo, useState } from "react";
import {
    Plus,
    Search,
    SlidersHorizontal,
} from "lucide-react";

import Modal from "../components/common/Modal";
import DialogBox from "../components/common/DialogBox";
import Pagination from "../components/common/Pagination";

import RolePermissionTable from "../components/rolepermissions/RolePermissionTable";
import RolePermissionForm from "../components/rolepermissions/RolePermissionForm";

const dummyRoles = [
    {
        id: "8f881f9d-b000-40e1-ac3f-96c63983fc41",
        name: "SUPERADMIN",
        description: "System Control",
    },
    {
        id: "a1234567-b000-40e1-ac3f-96c63983fc42",
        name: "ADMIN",
        description: "System Administrator",
    },
    {
        id: "b1234567-b000-40e1-ac3f-96c63983fc43",
        name: "CUSTOMER",
        description: "Customer Access",
    },
    {
        id: "c1234567-b000-40e1-ac3f-96c63983fc44",
        name: "OPERATOR",
        description: "Operational Access",
    },
    {
        id: "d1234567-b000-40e1-ac3f-96c63983fc45",
        name: "INVENTORY_MANAGER",
        description: "Inventory Management",
    },
];

const allPermissions = [
    {
        permission_id: "5b06bb1d-6442-4418-8b5d-fa680d10e7b6",
        permission_code: "product.read",
        permission_name: "Read Product",
    },
    {
        permission_id: "dcb86c6e-d110-425e-82d1-23a834e9721b",
        permission_code: "inventory.read",
        permission_name: "Read Inventory",
    },
    {
        permission_id: "9f641c03-2992-4396-9fa5-ab66bbd85059",
        permission_code: "stock.adjust",
        permission_name: "Adjust Stock",
    },
    {
        permission_id: "34db29b6-d508-49c9-b79f-f242d20c31c2",
        permission_code: "stock.history.read",
        permission_name: "Read Stock History",
    },
    {
        permission_id: "6ef657e3-debb-4c5e-bcbd-42c3804e42f1",
        permission_code: "booking.read",
        permission_name: "Read Booking",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789001",
        permission_code: "booking.create",
        permission_name: "Create Booking",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789002",
        permission_code: "booking.confirm",
        permission_name: "Confirm Booking",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789003",
        permission_code: "booking.cancel",
        permission_name: "Cancel Booking",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789004",
        permission_code: "user.read",
        permission_name: "Read User",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789005",
        permission_code: "user.create",
        permission_name: "Create User",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789006",
        permission_code: "user.update",
        permission_name: "Update User",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789007",
        permission_code: "user.status",
        permission_name: "Update User Status",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789008",
        permission_code: "role.read",
        permission_name: "Read Role",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789009",
        permission_code: "role.manage",
        permission_name: "Manage Role",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789010",
        permission_code: "permission.read",
        permission_name: "Read Permission",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789011",
        permission_code: "permission.manage",
        permission_name: "Manage Permission",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789012",
        permission_code: "dashboard.read",
        permission_name: "Read Dashboard",
    },
    {
        permission_id: "a1f5c6d7-1111-4444-8888-123456789013",
        permission_code: "auditlog.read",
        permission_name: "Read Audit Log",
    },
];

const initialAssignments = {
    "8f881f9d-b000-40e1-ac3f-96c63983fc41": [
        "product.read",
        "inventory.read",
        "stock.adjust",
        "stock.history.read",
        "booking.read",
        "booking.create",
        "booking.confirm",
        "booking.cancel",
        "user.read",
        "user.create",
        "user.update",
        "user.status",
        "role.read",
        "role.manage",
        "permission.read",
        "permission.manage",
        "dashboard.read",
        "auditlog.read",
    ],

    "a1234567-b000-40e1-ac3f-96c63983fc42": [
        "product.read",
        "inventory.read",
        "stock.adjust",
        "stock.history.read",
        "booking.read",
        "booking.create",
        "booking.confirm",
        "booking.cancel",
        "user.read",
        "user.create",
        "user.update",
        "dashboard.read",
        "auditlog.read",
    ],

    "b1234567-b000-40e1-ac3f-96c63983fc43": [
        "product.read",
        "booking.read",
        "booking.create",
        "dashboard.read",
    ],

    "c1234567-b000-40e1-ac3f-96c63983fc44": [
        "product.read",
        "inventory.read",
        "stock.history.read",
        "booking.read",
        "booking.create",
        "dashboard.read",
    ],

    "d1234567-b000-40e1-ac3f-96c63983fc45": [
        "product.read",
        "inventory.read",
        "stock.adjust",
        "stock.history.read",
        "dashboard.read",
    ],
};

export default function RolePermissions() {
    const [roles, setRoles] = useState(dummyRoles);
    const [assignments, setAssignments] =
        useState(initialAssignments);

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("view");
    const [selectedRole, setSelectedRole] = useState(null);

    const filteredRoles = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        return roles.filter((role) => {
            const matchesSearch =
                !keyword ||
                role.name.toLowerCase().includes(keyword) ||
                role.description.toLowerCase().includes(keyword);

            const matchesFilter =
                roleFilter === "all" ||
                role.name === roleFilter;

            return matchesSearch && matchesFilter;
        });
    }, [roles, search, roleFilter]);

    const totalPages = Math.ceil(
        filteredRoles.length / itemsPerPage
    );

    const paginatedRoles = useMemo(() => {
        const startIndex =
            (currentPage - 1) * itemsPerPage;

        return filteredRoles.slice(
            startIndex,
            startIndex + itemsPerPage
        );
    }, [filteredRoles, currentPage]);

    const rolesWithPermissionCount = useMemo(() => {
        return paginatedRoles.map((role) => ({
            ...role,
            permission_count:
                assignments[role.id]?.length ?? 0,
        }));
    }, [paginatedRoles, assignments]);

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

    const getRolePermissions = (roleId) => {
        const assignedCodes = assignments[roleId] ?? [];

        return allPermissions.map((permission) => ({
            ...permission,
            assigned: assignedCodes.includes(
                permission.permission_code
            ),
        }));
    };

    const handleSubmit = (data) => {
        setAssignments((prev) => ({
            ...prev,
            [data.role_id]: data.permissions
                .filter((permission) => permission.assigned)
                .map((permission) => permission.permission_code),
        }));

        closeModal();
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

    const permissionCount =
        selectedRole
            ? assignments[selectedRole.id]?.length ?? 0
            : 0;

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
                                    onClick={() =>
                                        handleFilterChange("all")
                                    }
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                                        roleFilter === "all"
                                            ? "bg-[#5b4618]/20 text-[#d9a928]"
                                            : "text-slate-400 hover:bg-white/[0.03] hover:text-white"
                                    }`}
                                >
                                    All Roles
                                </button>

                                {roles.map((role) => (
                                    <button
                                        key={role.id}
                                        type="button"
                                        onClick={() =>
                                            handleFilterChange(
                                                role.name
                                            )
                                        }
                                        className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                                            roleFilter === role.name
                                                ? "bg-[#5b4618]/20 text-[#d9a928]"
                                                : "text-slate-400 hover:bg-white/[0.03] hover:text-white"
                                        }`}
                                    >
                                        {role.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                <RolePermissionTable
                    roles={rolesWithPermissionCount}
                    onView={openViewModal}
                    onManage={openManageModal}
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
                            permissions={getRolePermissions(
                                selectedRole.id
                            )}
                            onSubmit={handleSubmit}
                            onCancel={closeModal}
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

                                <div className="flex flex-wrap gap-2">
                                    {(
                                        assignments[
                                            selectedRole.id
                                        ] ?? []
                                    ).length > 0 ? (
                                        assignments[
                                            selectedRole.id
                                        ].map((code) => (
                                            <span
                                                key={code}
                                                className="rounded-md border border-[#5b4618] bg-[#5b4618]/20 px-2.5 py-1 text-[11px] font-medium text-[#d9a928]"
                                            >
                                                {code}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="text-sm text-slate-600">
                                            No permissions assigned.
                                        </p>
                                    )}
                                </div>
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