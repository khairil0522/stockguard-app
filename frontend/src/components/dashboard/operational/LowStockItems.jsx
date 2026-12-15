import { ArrowRight } from "lucide-react";
import Panel from "../shared/Panel";
import PanelHeading from "../shared/PanelHeading";
import { formatNumber } from "../../../utils/formatters";
import { useState } from "react";
import LowStockModal from "./LowStockModal";

export default function LowStockItems({ items = [], total = 0 }) {
    const getStockStatus = (onHand, minStock) => {
        if (onHand < minStock) {
            return "bg-red-500/15 text-red-300";
        }

        if (onHand <= minStock * 1.5) {
            return "bg-yellow-500/15 text-yellow-300";
        }

        return "bg-emerald-500/15 text-emerald-300";
    };

    const [isLowStockOpen, setIsLowStockOpen] = useState(false);

    return (
        <>
            <Panel className="overflow-hidden">
                <PanelHeading
                    title="Low Stock Items"
                    subtitle="Products below their minimum stock level"
                    action={
                        total > 5 && (
                            <button
                                type="button"
                                onClick={() => setIsLowStockOpen(true)}
                                className="flex items-center gap-1 text-xs font-medium text-[#e0b44e] hover:text-[#f6d27d]"
                            >
                                View All
                                <ArrowRight size={14} />
                            </button>
                        )
                    }
                />

                <div className="overflow-x-auto px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
                    {items.length > 0 ? (
                        <table className="w-full min-w-[650px] text-left text-xs">
                            <thead>
                                <tr className="bg-white/[0.045] text-zinc-400">
                                    <th className="rounded-l-lg px-3 py-2.5 font-medium">SKU</th>
                                    <th className="px-3 py-2.5 font-medium">Product Name</th>
                                    <th className="px-3 py-2.5 text-center font-medium">On Hand</th>
                                    <th className="rounded-r-lg px-3 py-2.5 text-center font-medium">Min. Stock</th>
                                </tr>
                            </thead>

                            <tbody>
                                {items.map((item) => (
                                    <tr
                                        key={item.product_id}
                                        className="border-b border-white/[0.055] last:border-0"
                                    >
                                        <td className="px-3 py-3 text-zinc-400">
                                            {item.sku}
                                        </td>

                                        <td className="px-3 py-3 font-medium text-zinc-200">
                                            {item.name}
                                        </td>

                                        <td className="px-3 py-3 text-center">
                                            <span
                                                className={`inline-flex min-w-10 justify-center rounded-lg px-2 py-1 font-semibold ${getStockStatus(
                                                    item.on_hand,
                                                    item.min_stock
                                                )}`}
                                            >
                                                {formatNumber(item.on_hand)}
                                            </span>
                                        </td>

                                        <td className="px-3 py-3 text-center text-zinc-400">
                                            {formatNumber(item.min_stock)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="flex h-[270px] items-center justify-center">
                            <p className="text-sm text-zinc-400">No data</p>
                        </div>
                    )}
                </div>
            </Panel>

            <LowStockModal
                isOpen={isLowStockOpen}
                onClose={() => setIsLowStockOpen(false)}
            />
        </>
    );
}
