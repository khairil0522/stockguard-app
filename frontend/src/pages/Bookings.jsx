import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import Modal from "../components/common/Modal";
import Pagination from "../components/common/Pagination";
import BookingForm from "../components/bookings/BookingForm";
import BookingTable from "../components/bookings/BookingTable";
import BookingDetail from "../components/bookings/BookingDetail";

const dummyBookings = [
    {
        id: 1,
        code: "BK-20261125-001",
        customer: "Budi Santoso",
        total_payment: "Rp 2.500.000",
        status: "confirmed",
        expiry_in: "—",
        created_by: "Admin - Khairil",
        items: [
            {
                id: 1,
                product: "Logitech MX Master 3S",
                sku: "LOG-MX3S-BLK",
                quantity: 2,
                unit_price: 750000,
            },
            {
                id: 2,
                product: "USB-C Hub",
                sku: "USB-HUB-001",
                quantity: 1,
                unit_price: 500000,
            },
        ],
    },
    {
        id: 2,
        code: "BK-20261125-002",
        customer: "Siti Rahma",
        total_payment: "Rp 3.350.000",
        status: "pending",
        expiry_in: "11m 24s",
        created_by: "Admin - Khairil",
        items: [
            {
                id: 1,
                product: "Logitech MX Master 3S",
                sku: "LOG-MX3S-BLK",
                quantity: 2,
                unit_price: 750000,
            },
            {
                id: 2,
                product: "USB-C Hub",
                sku: "USB-HUB-001",
                quantity: 1,
                unit_price: 500000,
            },
        ],
    },
    {
        id: 3,
        code: "BK-20261125-003",
        customer: "Andi Pratama",
        total_payment: "Rp 850.000",
        status: "confirmed",
        expiry_in: "—",
        created_by: "Admin - Dodo",
        items: [
            {
                id: 1,
                product: "Logitech MX Master 3S",
                sku: "LOG-MX3S-BLK",
                quantity: 2,
                unit_price: 750000,
            },
            {
                id: 2,
                product: "USB-C Hub",
                sku: "USB-HUB-001",
                quantity: 1,
                unit_price: 500000,
            },
        ],
    },
    {
        id: 4,
        code: "BK-20261125-004",
        customer: "Rina Amelia",
        total_payment: "Rp 4.200.000",
        status: "cancelled",
        expiry_in: "—",
        created_by: "Admin - Khairil",
        items: [
            {
                id: 1,
                product: "Logitech MX Master 3S",
                sku: "LOG-MX3S-BLK",
                quantity: 2,
                unit_price: 750000,
            },
            {
                id: 2,
                product: "USB-C Hub",
                sku: "USB-HUB-001",
                quantity: 1,
                unit_price: 500000,
            },
        ],
    },
    {
        id: 5,
        code: "BK-20261125-005",
        customer: "Fajar Nugraha",
        total_payment: "Rp 1.500.000",
        status: "pending",
        expiry_in: "13m 43s",
        created_by: "Admin - Bayu",
        items: [
            {
                id: 1,
                product: "Logitech MX Master 3S",
                sku: "LOG-MX3S-BLK",
                quantity: 2,
                unit_price: 750000,
            },
            {
                id: 2,
                product: "USB-C Hub",
                sku: "USB-HUB-001",
                quantity: 1,
                unit_price: 500000,
            },
        ],
    },
    {
        id: 6,
        code: "BK-20261125-006",
        customer: "Dewi Lestari",
        total_payment: "Rp 2.100.000",
        status: "confirmed",
        expiry_in: "—",
        created_by: "Admin - Khairil",
        items: [
            {
                id: 1,
                product: "Logitech MX Master 3S",
                sku: "LOG-MX3S-BLK",
                quantity: 2,
                unit_price: 750000,
            },
            {
                id: 2,
                product: "USB-C Hub",
                sku: "USB-HUB-001",
                quantity: 1,
                unit_price: 500000,
            },
        ],
    },
];

export default function Booking() {
    const [bookings, setBookings] = useState(dummyBookings);

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const itemsPerPage = 5;

    const filteredBookings = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        return bookings.filter((booking) => {
            const matchesSearch =
                !keyword ||
                booking.code.toLowerCase().includes(keyword) ||
                booking.customer.toLowerCase().includes(keyword) ||
                booking.created_by.toLowerCase().includes(keyword);

            const matchesStatus =
                filterStatus === "all" ||
                booking.status === filterStatus;

            return matchesSearch && matchesStatus;
        });
    }, [bookings, search, filterStatus]);

    const totalPages = Math.ceil(
        filteredBookings.length / itemsPerPage
    );

    const paginatedBookings = filteredBookings.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleSearchChange = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleFilterChange = (value) => {
        setFilterStatus(value);
        setCurrentPage(1);
    };

    const handleCreateBooking = (payload) => {
        const newBooking = {
            id: Date.now(),
            code: `BK-20261125-${String(
                bookings.length + 1
            ).padStart(3, "0")}`,
            customer: payload.customer,
            total_payment: "Rp 0",
            status: "pending",
            expiry_in: "02h 00m",
            created_by: "Admin - Khairil",
        };

        setBookings((current) => [
            newBooking,
            ...current,
        ]);

        setIsFormOpen(false);
        setCurrentPage(1);
    };

    const handleView = (booking) => {
        console.log("SELECTED BOOKING:", booking);
        console.log("BOOKING ITEMS:", booking.items);

        setSelectedBooking(booking);
        setIsDetailOpen(true);
    };

    const handleConfirm = (booking) => {
        setBookings((current) =>
            current.map((item) =>
                item.id === booking.id
                    ? {
                        ...item,
                        status: "confirmed",
                        expiry_in: "—",
                    }
                    : item
            )
        );
    };

    const handleCancel = (booking) => {
        setBookings((current) =>
            current.map((item) =>
                item.id === booking.id
                    ? {
                        ...item,
                        status: "cancelled",
                        expiry_in: "—",
                    }
                    : item
            )
        );
    };

    return (
        <div className="p-4 sm:p-6">
            {/* Header */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-white">
                        Bookings
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage booking transactions and reservations.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5b83b]"
                >
                    <Plus size={17} />
                    Create Booking
                </button>
            </div>

            {/* Toolbar */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">

                {/* Search */}
                <div className="relative flex-1">
                    <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                        type="text"
                        placeholder="Search bookings..."
                        value={search}
                        onChange={(e) => {
                            handleSearchChange(e.target.value);
                        }}
                        className="w-full rounded-lg border border-[#292929] bg-[#111113] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                    />
                </div>

                {/* Filter */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm text-slate-400 transition hover:border-[#5b4618] hover:text-[#d9a928] sm:w-auto"
                    >
                        <SlidersHorizontal size={17} />
                        Filter
                    </button>

                    {isFilterOpen && (
                        <div className="absolute right-0 z-20 mt-2 w-48 rounded-xl border border-[#292929] bg-[#111113] p-2 shadow-xl">

                            <button
                                type="button"
                                onClick={() => {
                                    setFilterStatus("all");
                                    setCurrentPage(1);
                                    setIsFilterOpen(false);
                                }}
                                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "all"
                                    ? "bg-[#d9a928]/10 text-[#d9a928]"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                All Bookings
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setFilterStatus("pending");
                                    setCurrentPage(1);
                                    setIsFilterOpen(false);
                                }}
                                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "pending"
                                    ? "bg-amber-500/10 text-amber-400"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                Pending
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setFilterStatus("confirmed");
                                    setCurrentPage(1);
                                    setIsFilterOpen(false);
                                }}
                                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "confirmed"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                Confirmed
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setFilterStatus("cancelled");
                                    setCurrentPage(1);
                                    setIsFilterOpen(false);
                                }}
                                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "cancelled"
                                    ? "bg-red-500/10 text-red-400"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                Cancelled
                            </button>

                        </div>
                    )}
                </div>

            </div>

            {/* Table */}
            <div className="mt-5">
                <BookingTable
                    bookings={paginatedBookings}
                    onView={handleView}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />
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

            {/* Create Booking Modal */}
            <Modal
                open={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                title="Create Booking"
                description="Create a new booking transaction."
                maxWidth="max-w-5xl"
            >
                <BookingForm
                    onSubmit={handleCreateBooking}
                    onCancel={() =>
                        setIsFormOpen(false)
                    }
                />
            </Modal>

            <Modal
                open={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedBooking(null);
                }}
                title="Booking Detail"
                description="View booking information and transaction details."
                maxWidth="max-w-4xl"
            >
                <BookingDetail
                    booking={selectedBooking}
                    onClose={() => {
                        setIsDetailOpen(false);
                        setSelectedBooking(null);
                    }}
                />
            </Modal>
        </div>
    );
}