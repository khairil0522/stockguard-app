import { CheckCircle2, Clock3, User, CalendarDays } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";
import noImage from "../../assets/no-image.png";

const BookingDetail = ({ booking, onClose }) => {
    if (!booking) return null;

    const statusConfig = {
        pending: {
            label: "Pending",
            className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
            icon: Clock3,
        },
        confirmed: {
            label: "Confirmed",
            className:
                "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
            icon: CheckCircle2,
        },
        cancelled: {
            label: "Cancelled",
            className: "bg-red-500/10 text-red-400 border-red-500/20",
            icon: Clock3,
        },
    };

    const status = statusConfig[booking.status] ?? {
        label: booking.status,
        className: "bg-slate-500/10 text-slate-400 border-slate-500/20",
        icon: Clock3,
    };

    const StatusIcon = status.icon;

    return (
        <div>
            {/* Summary */}
            <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                    <p className="text-xs text-slate-500">Booking Code</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                        {booking.code}
                    </p>
                </div>

                <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                    <p className="text-xs text-slate-500">Status</p>

                    <div
                        className={`mt-2 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${status.className}`}
                    >
                        <StatusIcon size={14} />
                        {status.label}
                    </div>
                </div>
            </div>

            {/* Customer & Booking Information */}
            <div className="px-6 pb-6">
                <div className="rounded-xl border border-[#292929] bg-[#111113]">
                    <div className="border-b border-[#292929] px-5 py-4">
                        <h3 className="text-sm font-semibold text-white">
                            Booking Information
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <User size={14} />
                                Customer
                            </div>

                            <p className="mt-1.5 text-sm font-medium text-white">
                                {booking.customer}
                            </p>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <CalendarDays size={14} />
                                Created By
                            </div>

                            <p className="mt-1.5 text-sm font-medium text-white">
                                {booking.created_by}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">
                                Expiry In
                            </p>

                            <p className="mt-1.5 text-sm text-slate-300">
                                {booking.expiry_in}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">
                                Total Payment
                            </p>

                            <p className="mt-1.5 text-base font-semibold text-[#d9a928]">
                                {formatCurrency(booking.total_payment, "IDR")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Items */}
            <div className="px-6 pb-6">
                <div className="rounded-xl border border-[#292929] bg-[#111113]">
                    <div className="border-b border-[#292929] px-5 py-4">
                        <h3 className="text-sm font-semibold text-white">
                            Booking Items
                        </h3>
                    </div>

                    <div className="divide-y divide-[#292929]">
                        {booking.item_list?.length > 0 ? (
                            booking.item_list.map((item) => {
                                const subtotal =
                                    item.qty * item.unit_price;

                                return (
                                    <div
                                        key={item.product_id}
                                        className="grid grid-cols-1 gap-4 px-5 py-4 sm:grid-cols-[56px_1fr_80px_140px_140px] sm:items-center"
                                    >
                                        {/* Product Image */}
                                        <div className="h-14 w-14 overflow-hidden rounded-lg border border-[#292929] bg-[#18181b]">
                                            <img
                                                src={item.product_image ?? noImage}
                                                alt={item.product_name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>

                                        {/* Product */}
                                        <div>
                                            <p className="text-sm font-medium text-white">
                                                {item.product_name}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Product ID: {item.product_id}
                                            </p>
                                        </div>

                                        {/* Quantity */}
                                        <div>
                                            <p className="text-xs text-slate-500 sm:hidden">
                                                Quantity
                                            </p>

                                            <p className="text-sm text-slate-300">
                                                {item.qty}
                                            </p>
                                        </div>

                                        {/* Unit Price */}
                                        <div>
                                            <p className="text-xs text-slate-500 sm:hidden">
                                                Unit Price
                                            </p>

                                            <p className="text-sm text-slate-300">
                                                {formatCurrency(
                                                    item.unit_price,
                                                    "IDR"
                                                )}
                                            </p>
                                        </div>

                                        {/* Subtotal */}
                                        <div>
                                            <p className="text-xs text-slate-500 sm:hidden">
                                                Subtotal
                                            </p>

                                            <p className="text-sm font-semibold text-[#d9a928]">
                                                {formatCurrency(
                                                    subtotal,
                                                    "IDR"
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="px-5 py-8 text-center">
                                <p className="text-sm text-slate-500">
                                    No booking items
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end border-t border-[#292929] px-6 py-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-[#292929] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default BookingDetail;