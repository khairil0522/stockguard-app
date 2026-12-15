import { Boxes, Layers3, Package, TriangleAlert } from "lucide-react";
import { formatNumber } from "../../../utils/formatters";

export default function InventoryStats({ stats }) {
    const inventoryStats = [
        {
            title: "Total Products",
            value: stats?.total_products ?? 0,
            icon: Package,
            note: "active products",
        },
        {
            title: "Total Stock (On Hand)",
            value: stats?.total_stock ?? 0,
            icon: Layers3,
            note: "units across all products",
        },
        {
            title: "Reserved Stock",
            value: stats?.reserved_stock ?? 0,
            icon: Boxes,
            note: "reserved units",
        },
        {
            title: "Low Stock Items",
            value: stats?.low_stock_items ?? 0,
            icon: TriangleAlert,
            note: "need attention",
        },
    ];

    return (
        <section
            aria-label="Inventory overview metrics"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4"
        >
            {inventoryStats.map(({ title, value, icon: Icon, note }) => (
                <article
                    key={title}
                    className="rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#151516] to-[#101113] p-4 sm:p-5"
                >
                    <div className="flex items-center justify-between gap-3">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#d8ad4d]/15 bg-[#d8ad4d]/[0.12] text-[#e2b64e]">
                            <Icon size={22} strokeWidth={1.8} />
                        </div>
                    </div>

                    <p className="mt-4 text-xs font-medium text-zinc-400">
                        {title}
                    </p>

                    <div className="mt-1 flex items-end justify-between gap-2">
                        <p className="text-2xl font-semibold tracking-tight sm:text-[27px]">
                            {formatNumber(value) || 0}
                        </p>

                        <p className="pb-1 text-[10px] text-zinc-600">
                            {note}
                        </p>
                    </div>
                </article>
            ))}
        </section>
    );
}
