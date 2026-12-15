import { useEffect, useState } from "react";
import {
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    LoaderCircle,
    X,
} from "lucide-react";

import { getLowStockView } from "../../../services/dashboardService";

export default function LowStockModal({ isOpen, onClose }) {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        total: 0,
        total_pages: 0,
        limit: 10,
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        if (!isOpen) return;

        let isActive = true;

        const fetchLowStock = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await getLowStockView(
                    page,
                    10,
                    "",
                    null
                );

                if (!isActive) return;

                setItems(response.items ?? []);

                setPagination({
                    total: response.total ?? 0,
                    total_pages: response.total_pages ?? 0,
                    limit: response.limit ?? 10,
                });
            } catch (err) {
                if (!isActive) return;

                setError(
                    err.response?.data?.detail ||
                    "Failed to load low stock items. Please try again."
                );
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        };

        fetchLowStock();

        return () => {
            isActive = false;
        };
    }, [isOpen, page, retryKey]);

    useEffect(() => {
        if (isOpen) {
            setPage(1);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handlePrevious = () => {
        setPage((current) => Math.max(1, current - 1));
    };

    const handleNext = () => {
        setPage((current) =>
            Math.min(pagination.total_pages, current + 1)
        );
    };

    const getStockStatus = (availableQty) => {
        if (availableQty <= 0) {
            return {
                label: "Out of Stock",
                style: "bg-red-500/15 text-red-300",
            };
        }

        return {
            label: "Low Stock",
            style: "bg-amber-500/15 text-amber-300",
        };
    };

    const currentPage =
        pagination.total_pages > 0 ? page : 0;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-0 backdrop-blur-sm sm:p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="low-stock-title"
                className="flex h-[100dvh] w-full flex-col overflow-hidden border border-white/10 bg-[#15171c] shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl md:max-w-6xl"
                onClick={(event) => event.stopPropagation()}
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-4 sm:px-6">
                    <div>
                        <h2
                            id="low-stock-title"
                            className="text-lg font-semibold text-white"
                        >
                            Low Stock Items
                        </h2>

                        <p className="mt-1 text-xs text-zinc-400">
                            Products that have reached or fallen below their minimum stock level
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                        aria-label="Close low stock modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-6 sm:py-5">
                    {isLoading ? (
                        <div className="flex min-h-[250px] items-center justify-center gap-3 text-sm text-zinc-400">
                            <LoaderCircle
                                size={20}
                                className="animate-spin"
                            />
                            Loading low stock items...
                        </div>
                    ) : error ? (
                        <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 text-center">
                            <AlertCircle
                                size={28}
                                className="text-red-400"
                            />

                            <p className="text-sm text-red-300">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    setRetryKey((key) => key + 1)
                                }
                                className="rounded-lg bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/15"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="flex min-h-[250px] items-center justify-center text-sm text-zinc-400">
                            No low stock items found.
                        </div>
                    ) : (
                        <>
                            {/* Mobile Card Layout */}
                            <div className="space-y-3 md:hidden">
                                {items.map((item) => {
                                    const status = getStockStatus(
                                        item.available_qty
                                    );

                                    return (
                                        <div
                                            key={item.product_id}
                                            className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0">
                                                    <p className="text-xs text-zinc-400">
                                                        {item.sku}
                                                    </p>

                                                    <p className="mt-1 break-words text-sm font-medium text-zinc-200">
                                                        {item.product_name}
                                                    </p>
                                                </div>

                                                <span
                                                    className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold ${status.style}`}
                                                >
                                                    {status.label}
                                                </span>
                                            </div>

                                            <div className="mt-3 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-3">
                                                <div>
                                                    <p className="text-[10px] text-zinc-500">
                                                        On Hand
                                                    </p>
                                                    <p className="mt-1 text-sm font-semibold text-zinc-200">
                                                        {item.on_hand}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-[10px] text-zinc-500">
                                                        Available
                                                    </p>
                                                    <p className="mt-1 text-sm font-semibold text-red-300">
                                                        {item.available_qty}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-[10px] text-zinc-500">
                                                        Min. Stock
                                                    </p>
                                                    <p className="mt-1 text-sm font-semibold text-zinc-200">
                                                        {item.min_stock}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Tablet & Desktop Table Layout */}
                            <div className="hidden md:block">
                                <table className="w-full table-fixed text-left text-xs">
                                    <thead>
                                        <tr className="bg-white/[0.045] text-zinc-400">
                                            <th className="w-[20%] rounded-l-lg px-3 py-3 font-medium">
                                                SKU
                                            </th>

                                            <th className="w-[30%] px-3 py-3 font-medium">
                                                Product
                                            </th>

                                            <th className="w-[12%] px-3 py-3 font-medium text-center">
                                                On Hand
                                            </th>

                                            <th className="w-[12%] px-3 py-3 font-medium text-center">
                                                Available
                                            </th>

                                            <th className="w-[12%] px-3 py-3 font-medium text-center">
                                                Min. Stock
                                            </th>

                                            <th className="w-[14%] rounded-r-lg px-3 py-3 font-medium">
                                                Status
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {items.map((item) => {
                                            const status = getStockStatus(
                                                item.available_qty
                                            );

                                            return (
                                                <tr
                                                    key={item.product_id}
                                                    className="border-b border-white/[0.055] last:border-0"
                                                >
                                                    <td className="break-words px-3 py-4 text-zinc-400">
                                                        {item.sku}
                                                    </td>

                                                    <td className="break-words px-3 py-4 font-medium text-zinc-200">
                                                        {item.product_name}
                                                    </td>

                                                    <td className="px-3 py-4 text-center text-zinc-300">
                                                        {item.on_hand}
                                                    </td>

                                                    <td className="px-3 py-4 text-center font-semibold text-red-300">
                                                        {item.available_qty}
                                                    </td>

                                                    <td className="px-3 py-4 text-center text-zinc-300">
                                                        {item.min_stock}
                                                    </td>

                                                    <td className="px-3 py-4">
                                                        <span
                                                            className={`inline-block rounded-md px-2 py-1 text-[10px] font-semibold ${status.style}`}
                                                        >
                                                            {status.label}
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>

                {/* Footer / Pagination */}
                <div className="flex shrink-0 flex-col gap-3 border-t border-white/[0.08] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <p className="text-xs text-zinc-400">
                        Total items:{" "}
                        <span className="font-semibold text-zinc-200">
                            {pagination.total}
                        </span>
                    </p>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <span className="text-xs text-zinc-400">
                            Page {currentPage} of {pagination.total_pages}
                        </span>

                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={handlePrevious}
                                disabled={page <= 1 || isLoading}
                                className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={14} />
                                Previous
                            </button>

                            <button
                                type="button"
                                onClick={handleNext}
                                disabled={
                                    page >= pagination.total_pages ||
                                    isLoading ||
                                    pagination.total_pages === 0
                                }
                                className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}