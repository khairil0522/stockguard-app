import { ArrowDown, ArrowUp } from "lucide-react";

const StockMovementTable = ({ movements = [] }) => {
    return (
        <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[900px]">
                    <thead>
                        <tr className="border-b border-[#292929] bg-[#1b1c1e]">

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Product
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Movement
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Quantity
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Reason
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Date
                            </th>

                        </tr>
                    </thead>

                    <tbody>
                        {movements.length > 0 ? (
                            movements.map((movement) => {
                                const isIncrease = movement.type === "increase";

                                return (
                                    <tr
                                        key={movement.id}
                                        className="border-b border-[#292929]"
                                    >
                                        {/* Product */}
                                        <td className="px-5 py-4">
                                            <p className="font-medium text-white">
                                                {movement.product}
                                            </p>
                                        </td>

                                        {/* Movement */}
                                        <td className="px-5 py-4">
                                            <div
                                                className={`flex items-center gap-2 text-sm font-medium ${
                                                    isIncrease
                                                        ? "text-emerald-400"
                                                        : "text-red-400"
                                                }`}
                                            >
                                                <div
                                                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                                                        isIncrease
                                                            ? "bg-emerald-500/10"
                                                            : "bg-red-500/10"
                                                    }`}
                                                >
                                                    {isIncrease ? (
                                                        <ArrowUp size={16} />
                                                    ) : (
                                                        <ArrowDown size={16} />
                                                    )}
                                                </div>

                                                <span>
                                                    {isIncrease
                                                        ? "Increase"
                                                        : "Decrease"}
                                                </span>
                                            </div>
                                        </td>

                                        {/* Quantity */}
                                        <td className="px-5 py-4">
                                            <span
                                                className={`text-sm font-semibold ${
                                                    isIncrease
                                                        ? "text-emerald-400"
                                                        : "text-red-400"
                                                }`}
                                            >
                                                {isIncrease ? "+" : "-"}
                                                {movement.quantity}
                                            </span>
                                        </td>

                                        {/* Reason */}
                                        <td className="px-5 py-4 text-sm text-slate-400">
                                            {movement.reason}
                                        </td>

                                        {/* Date */}
                                        <td className="px-5 py-4 text-sm text-slate-500">
                                            {movement.date}
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-5 py-12 text-center"
                                >
                                    <p className="text-sm font-medium text-slate-300">
                                        No stock movement found
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Stock adjustments will appear here.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-[#292929] md:hidden">
                {movements.length > 0 ? (
                    movements.map((movement) => {
                        const isIncrease = movement.type === "increase";

                        return (
                            <div
                                key={movement.id}
                                className="p-4"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="font-medium text-white">
                                            {movement.product}
                                        </p>

                                        <div
                                            className={`mt-2 flex items-center gap-2 text-xs font-medium ${
                                                isIncrease
                                                    ? "text-emerald-400"
                                                    : "text-red-400"
                                            }`}
                                        >
                                            {isIncrease ? (
                                                <ArrowUp size={14} />
                                            ) : (
                                                <ArrowDown size={14} />
                                            )}

                                            <span>
                                                {isIncrease
                                                    ? "Increase"
                                                    : "Decrease"}
                                            </span>
                                        </div>
                                    </div>

                                    <span
                                        className={`text-sm font-semibold ${
                                            isIncrease
                                                ? "text-emerald-400"
                                                : "text-red-400"
                                        }`}
                                    >
                                        {isIncrease ? "+" : "-"}
                                        {movement.quantity}
                                    </span>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Reason
                                        </p>

                                        <p className="mt-1 text-sm text-slate-300">
                                            {movement.reason}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Date
                                        </p>

                                        <p className="mt-1 text-sm text-slate-400">
                                            {movement.date}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="px-4 py-12 text-center">
                        <p className="text-sm font-medium text-slate-300">
                            No stock movement found
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            Stock adjustments will appear here.
                        </p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default StockMovementTable;