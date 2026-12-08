import { useState, useEffect } from "react";
import { Plus, SlidersHorizontal } from "lucide-react";

import Modal from "../components/common/Modal";
import Pagination from "../components/common/Pagination";
import BookingForm from "../components/bookings/BookingForm";
import BookingTable from "../components/bookings/BookingTable";
import BookingDetail from "../components/bookings/BookingDetail";
import DialogBox from "../components/common/DialogBox";

import { fetchBookings, confirmBooking, cancelBooking } from "../services/bookingService";
import { useAuth } from "../context/AuthContext";

export default function Booking() {
    const { hasRole, hasPermission } = useAuth();

    const canCreateBooking =
        hasRole("CUSTOMER") &&
        hasPermission("booking.create");

    const canConfirmBooking =
        (hasRole("GUDANG") ||
            hasRole("ADMIN") ||
            hasRole("SUPERADMIN")) &&
        hasPermission("booking.confirm");

    const canCancelBooking =
        hasRole("CUSTOMER") &&
        hasPermission("booking.cancel");

    const [bookings, setBookings] = useState([]);

    const [filterStatus, setFilterStatus] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [bookingCode, setBookingCode] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [createdBy, setCreatedBy] = useState("");
    const [product, setProduct] = useState("");
    const [loading, setLoading] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const itemsPerPage = 5;
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
        onConfirm: null,
    });

    const handleFilterChange = (setter) => (value) => {
        setter(value);
        setCurrentPage(1);
    };

    useEffect(() => {
        const loadBookings = async () => {
            try {
                setLoading(true);

                const response = await fetchBookings(
                    currentPage,
                    itemsPerPage,
                    filterStatus === "all" ? null : filterStatus.toUpperCase(),
                    bookingCode,
                    customerName,
                    createdBy,
                    product
                );

                setBookings(response.items);
                setTotalPages(response.total_pages);
                setTotal(response.total);
            } catch (error) {
                console.error("Failed to fetch bookings:", error);
            } finally {
                setLoading(false);
            }
        };

        loadBookings();
    }, [currentPage, filterStatus, bookingCode, customerName, createdBy, product, refreshKey]);

    const handleCreateBooking = () => {
        setIsFormOpen(false);
        setCurrentPage(1);
        setRefreshKey((current) => current + 1);

        setDialog({
            isOpen: true,
            title: "Booking Created",
            message: "Booking berhasil dibuat.",
            type: "success",
            onConfirm: () => {
                setDialog((current) => ({
                    ...current,
                    isOpen: false,
                    onConfirm: null,
                }));
            },
        });
    };

    const handleView = (booking) => {
        console.log("SELECTED BOOKING:", booking);
        console.log("BOOKING ITEMS:", booking.item_list);

        setSelectedBooking(booking);
        setIsDetailOpen(true);
    };

    const handleConfirm = (booking) => {
        setDialog({
            isOpen: true,
            title: "Confirm Booking",
            message: `Are you sure you want to confirm booking ${booking.code}?`,
            type: "confirm",
            onConfirm: async () => {
                try {
                    await confirmBooking(booking.id);

                    setDialog((current) => ({
                        ...current,
                        isOpen: false,
                    }));

                    setRefreshKey((current) => current + 1);
                } catch (error) {
                    console.error("Failed to confirm booking:", error);

                    setDialog({
                        isOpen: true,
                        title: "Confirm Booking Failed",
                        message:
                            error.response?.data?.detail ||
                            "Failed to confirm booking.",
                        type: "error",
                        onConfirm: () =>
                            setDialog((current) => ({
                                ...current,
                                isOpen: false,
                            })),
                    });
                }
            },
        });
    };

    const handleCancel = (booking) => {
        setDialog({
            isOpen: true,
            title: "Cancel Booking",
            message: `Are you sure you want to cancel booking ${booking.code}?`,
            type: "confirm",
            onConfirm: async () => {
                try {
                    await cancelBooking(booking.id);

                    setDialog((current) => ({
                        ...current,
                        isOpen: false,
                    }));

                    setRefreshKey((current) => current + 1);
                } catch (error) {
                    console.error("Failed to cancel booking:", error);

                    setDialog({
                        isOpen: true,
                        title: "Cancel Booking Failed",
                        message:
                            error.response?.data?.detail ||
                            "Failed to cancel booking.",
                        type: "error",
                        onConfirm: () =>
                            setDialog((current) => ({
                                ...current,
                                isOpen: false,
                            })),
                    });
                }
            },
        });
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

                {canCreateBooking && (
                    <button
                        type="button"
                        onClick={() => setIsFormOpen(true)}
                        className="flex items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5b83b]"
                    >
                        <Plus size={17} />
                        Create Booking
                    </button>
                )}

            </div>

            {/* Toolbar */}
            <div className="mt-6 flex flex-col gap-3 xl:flex-row xl:items-center">

                {/* Booking Code */}
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="Booking Code"
                        value={bookingCode}
                        onChange={(e) =>
                            handleFilterChange(setBookingCode)(e.target.value)
                        }
                        className="w-full rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                    />
                </div>

                {/* Customer */}
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="Customer Name"
                        value={customerName}
                        onChange={(e) =>
                            handleFilterChange(setCustomerName)(e.target.value)
                        }
                        className="w-full rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                    />
                </div>

                {/* Created By */}
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="Created By"
                        value={createdBy}
                        onChange={(e) =>
                            handleFilterChange(setCreatedBy)(e.target.value)
                        }
                        className="w-full rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                    />
                </div>

                {/* Product */}
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="Product"
                        value={product}
                        onChange={(e) =>
                            handleFilterChange(setProduct)(e.target.value)
                        }
                        className="w-full rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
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
                    bookings={bookings}
                    onView={handleView}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                    canConfirm={canConfirmBooking}
                    canCancel={canCancelBooking}
                />
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-4 overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        total={total}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}

            {/* Create Booking Modal */}
            {canCreateBooking && (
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
            )}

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

            <DialogBox
                isOpen={dialog.isOpen}
                title={dialog.title}
                message={dialog.message}
                type={dialog.type}
                onConfirm={dialog.onConfirm}
                onCancel={() =>
                    setDialog((current) => ({
                        ...current,
                        isOpen: false,
                    }))
                }
            />
        </div>
    );
}