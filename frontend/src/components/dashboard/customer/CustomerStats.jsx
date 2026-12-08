import { CalendarDays, Wallet } from "lucide-react";
import { formatCurrency } from "../../../utils/formatters";

export default function CustomerStats({ dashboard }) {
    const stats = [
        {
            title: "Outstanding Bookings",
            value: dashboard?.outstanding_bookings ?? 0,
            description: "Bookings awaiting completion",
            icon: CalendarDays,
            isCurrency: false,
        },
        {
            title: "Total Purchases",
            value: dashboard?.total_purchases ?? 0,
            description: "Your total purchase value",
            icon: Wallet,
            isCurrency: true,
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {stats.map(({ title, value, description, icon: Icon, isCurrency }) => (
                <article
                    key={title}
                    className="rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#151516] to-[#101113] p-4 sm:p-5"
                >
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-medium text-zinc-400">
                                {title}
                            </p>

                            <p className="mt-2 break-words text-2xl font-semibold tracking-tight sm:text-3xl">
                                {isCurrency ? formatCurrency(value, "IDR") : value}
                            </p>
                        </div>

                        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#d8ad4d]/15 bg-[#d8ad4d]/[0.12] text-[#e2b64e]">
                            <Icon size={21} strokeWidth={1.8} />
                        </div>
                    </div>

                    <p className="mt-4 text-[11px] text-zinc-500">
                        {description}
                    </p>
                </article>
            ))}
        </section>
    );
}
