import { CalendarDays, Clock3, Hash } from "lucide-react";
import { formatDateID } from "../../../utils/formatters";

import Panel from "../shared/Panel";
import PanelHeading from "../shared/PanelHeading";

const getStatusStyle = (status) => {
    switch (status) {
        case "CONFIRMED":
            return "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";

        case "PENDING":
            return "bg-amber-500/10 text-amber-300 border-amber-500/20";

        case "EXPIRED":
            return "bg-red-500/10 text-red-300 border-red-500/20";

        case "CANCELLED":
            return "bg-zinc-500/10 text-zinc-300 border-zinc-500/20";

        case "COMPLETED":
            return "bg-blue-500/10 text-blue-300 border-blue-500/20";

        default:
            return "bg-zinc-500/10 text-zinc-300 border-zinc-500/20";
    }
};

export default function RecentsBookings({ bookings = [] }) {
    return (
        <Panel className="overflow-hidden">
            <PanelHeading
                title="Recent Bookings"
                subtitle="Your latest reservation activity"
            />

            <div className="p-4 sm:p-5 sm:pt-4">
                {bookings.length > 0 ? (
                    <div className="space-y-3">
                        {bookings.map((booking) => (
                            <article
                                key={booking.booking_id}
                                className="min-w-0 rounded-xl border border-white/[0.07] bg-[#151617] p-4"
                            >
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                                            <Hash size={13} />
                                            Booking ID
                                        </div>

                                        <p className="mt-1 break-all text-sm font-medium text-zinc-200">
                                            {booking.booking_id}
                                        </p>
                                    </div>

                                    <span
                                        className={`w-fit shrink-0 rounded-lg border px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(booking.status)}`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-3 sm:grid-cols-2">
                                    <div>
                                        <div className="flex items-center gap-2 text-[11px] text-zinc-500">
                                            <CalendarDays size={13} />
                                            Created At
                                        </div>

                                        <p className="mt-1 text-xs text-zinc-300">
                                            {formatDateID(booking.created_at)}
                                        </p>
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2 text-[11px] text-zinc-500">
                                            <Clock3 size={13} />
                                            Expired At
                                        </div>

                                        <p className="mt-1 text-xs text-zinc-300">
                                            {booking.expired_at
                                                ? formatDateID(booking.expired_at)
                                                : "-"}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
                        <CalendarDays size={30} className="mb-3 text-zinc-600" />

                        <p className="text-sm font-medium text-zinc-300">
                            No Booking History
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                            Your recent bookings will appear here.
                        </p>
                    </div>
                )}
            </div>
        </Panel>
    );
}
