
import { CalendarDays, Clock3, Hash } from "lucide-react";
import { formatDateID } from "../../../utils/formatters";

import Panel from "../shared/Panel";
import PanelHeading from "../shared/PanelHeading";

export default function ActiveBooking({ booking }) {
    if (!booking) {
        return (
            <Panel>
                <PanelHeading
                    title="Active Booking"
                    subtitle="Your current reservation"
                />

                <div className="flex min-h-[180px] flex-col items-center justify-center px-4 py-8 text-center">
                    <CalendarDays
                        size={30}
                        className="mb-3 text-zinc-600"
                    />

                    <p className="text-sm font-medium text-zinc-300">
                        No Active Booking
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                        You don't have any pending bookings at the moment.
                    </p>
                </div>
            </Panel>
        );
    }

    return (
        <Panel>
            <PanelHeading
                title="Active Booking"
                subtitle="Your current reservation"
                action={
                    <span className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold text-amber-300">
                        {booking.status}
                    </span>
                }
            />

            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:px-6 sm:pb-6">
                <div className="min-w-0 rounded-xl border border-white/[0.07] bg-[#151617] p-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Hash size={14} />
                        Booking ID
                    </div>

                    <p className="mt-2 break-all text-sm font-medium text-zinc-200">
                        {booking.booking_id}
                    </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#151617] p-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <CalendarDays size={14} />
                        Created At
                    </div>

                    <p className="mt-2 text-sm font-medium text-zinc-200">
                        {formatDateID(booking.created_at)}
                    </p>
                </div>

                <div className="rounded-xl border border-amber-500/10 bg-amber-500/[0.04] p-4 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs text-amber-300/70">
                        <Clock3 size={14} />
                        Booking Expiration
                    </div>

                    <p className="mt-2 text-sm font-semibold text-amber-300">
                        {formatDateID(booking.expired_at)}
                    </p>
                </div>
            </div>
        </Panel>
    );
}
