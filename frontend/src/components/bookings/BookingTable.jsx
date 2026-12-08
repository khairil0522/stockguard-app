import { Check, Eye, X } from "lucide-react";
import ActionButton from "../common/ActionButton";
import { formatDateID, formatCurrency } from "../../utils/formatters";

const BookingTable = ({
    bookings = [],
    onView,
    onConfirm,
    onCancel,
    canConfirm = false,
    canCancel = false,
}) => {
    return (
        <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[1000px]">
                    <thead>
                        <tr className="border-b border-[#292929] bg-[#1b1c1e]">

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Booking Code
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Customer
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Total Payment
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Status
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Expiry In
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Created By
                            </th>

                            <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Action
                            </th>

                        </tr>
                    </thead>

                    <tbody>
                        {bookings.length > 0 ? (
                            bookings.map((booking) => (
                                <tr
                                    key={booking.id}
                                    className="border-b border-[#292929]"
                                >

                                    {/* Booking Code */}
                                    <td className="px-5 py-4">
                                        <p className="px-6 py-4 text-xs font-mono text-gray-300">
                                            {booking.code}
                                        </p>
                                    </td>

                                    {/* Customer */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm text-slate-300">
                                            {booking.customer}
                                        </p>
                                    </td>

                                    {/* Total Payment */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm font-medium text-white">
                                            {formatCurrency(booking.total_payment)}
                                        </p>
                                    </td>

                                    {/* Status */}
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${booking.status === "pending"
                                                ? "bg-amber-500/10 text-amber-400"
                                                : booking.status === "confirmed"
                                                    ? "bg-emerald-500/10 text-emerald-400"
                                                    : booking.status === "cancelled"
                                                        ? "bg-red-500/10 text-red-400"
                                                        : "bg-slate-500/10 text-slate-400"
                                                }`}
                                        >
                                            {booking.status.charAt(0).toUpperCase() +
                                                booking.status.slice(1)}
                                        </span>
                                    </td>

                                    {/* Expiry */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm text-slate-400">
                                            {formatDateID(booking.expiry_in)}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4">
                                        <p className="text-sm text-slate-400">
                                            {booking.created_by}
                                        </p>
                                    </td>

                                    {/* Action */}
                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">

                                            <ActionButton
                                                type="view"
                                                label="View"
                                                onClick={() =>
                                                    onView?.(booking)
                                                }
                                            />
                                            {booking.status === "pending" && (
                                                <>
                                                    {canConfirm && (
                                                        <ActionButton
                                                            type="confirm"
                                                            label="Confirm"
                                                            onClick={() =>
                                                                onConfirm?.(booking)
                                                            }
                                                        />
                                                    )}

                                                    {canCancel && (
                                                        <ActionButton
                                                            type="cancel"
                                                            label="Cancel"
                                                            onClick={() =>
                                                                onCancel?.(booking)
                                                            }
                                                        />
                                                    )}
                                                </>
                                            )}

                                        </div>
                                    </td>

                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="px-5 py-12 text-center"
                                >
                                    <p className="text-sm font-medium text-slate-300">
                                        No bookings found
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Booking records will appear here.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-[#292929] md:hidden">
                {bookings.length > 0 ? (
                    bookings.map((booking) => (
                        <div
                            key={booking.id}
                            className="p-4"
                        >
                            <div className="flex items-start justify-between gap-4">

                                <div>
                                    <p className="font-medium text-xs text-white">
                                        {booking.code}
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        {booking.customer}
                                    </p>
                                </div>

                                <span
                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${booking.status === "pending"
                                        ? "bg-amber-500/10 text-amber-400"
                                        : booking.status === "confirmed"
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : booking.status === "cancelled"
                                                ? "bg-red-500/10 text-red-400"
                                                : "bg-slate-500/10 text-slate-400"
                                        }`}
                                >
                                    {booking.status.charAt(0).toUpperCase() +
                                        booking.status.slice(1)}
                                </span>

                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3">

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Total Payment
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-white">
                                        {formatCurrency(booking.total_payment)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Expiry In
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        {formatDateID(booking.expiry_in)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Created By
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        {booking.created_by}
                                    </p>
                                </div>

                            </div>

                            <div className="mt-4 flex gap-2">

                                <ActionButton
                                    type="view"
                                    label="View"
                                    onClick={() =>
                                        onView?.(booking)
                                    }
                                />
                                {booking.status === "pending" && (
                                    <>

                                        {canConfirm && (
                                            <ActionButton
                                                type="confirm"
                                                label="Confirm"
                                                onClick={() =>
                                                    onConfirm?.(booking)
                                                }
                                            />
                                        )}

                                        {canCancel && (
                                            <ActionButton
                                                type="cancel"
                                                label="Cancel"
                                                onClick={() =>
                                                    onCancel?.(booking)
                                                }
                                            />
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="px-4 py-12 text-center">
                        <p className="text-sm font-medium text-slate-300">
                            No bookings found
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            Booking records will appear here.
                        </p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default BookingTable;