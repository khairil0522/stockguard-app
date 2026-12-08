import { useState, useEffect } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import StockMovementTable from "../components/stock_movement/StockMovementTable";
import StockMovementForm from "../components/stock_movement/StockMovementForm";
import Pagination from "../components/common/Pagination";
import Modal from "../components/common/Modal";
import { fetchStockMovements, createStockAdjustment } from "../services/stockService";
import { formatMovementDate } from "../utils/formatters";
import DialogBox from "../components/common/DialogBox";

const StockMovement = () => {
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isAdjustStockOpen, setIsAdjustStockOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [movements, setMovements] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);

    const itemsPerPage = 5;

    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
        onConfirm: undefined,
        onCancel: undefined,
    });

    const loadMovements = async () => {
        try {
            const response = await fetchStockMovements(currentPage, itemsPerPage, filterType === "all" ? null : filterType.toUpperCase(), search);

            const normalizedMovements = response.items.map((movement) => ({
                id: movement.id,
                product: movement.product_name,
                type: movement.movement_type.toLowerCase(),
                quantity: movement.quantity,
                reason: movement.reason,
                date: formatMovementDate(movement.created_at),
            }));

            setMovements(normalizedMovements);
            setTotalPages(response.total_pages);
            setTotal(response.total);
        } catch (error) {
            console.error("Failed to load stock movements:", error);
        }
    };

    useEffect(() => {
        loadMovements();
    }, [currentPage, filterType, search]);

    const handleAdjustStock = async (data) => {
        try {
            await createStockAdjustment(data.product_id, {
                movement_type: data.type.toUpperCase(),
                quantity: data.quantity,
                reason: data.reason,
            });

            setIsAdjustStockOpen(false);
            await loadMovements();

            setDialog({
                isOpen: true,
                title: "Stock Adjusted",
                message: "Stock berhasil diperbarui.",
                type: "success",
                onConfirm: () => {
                    setDialog((prev) => ({
                        ...prev,
                        isOpen: false,
                        onConfirm: undefined,
                        onCancel: undefined,
                    }));
                },
            });

        } catch (error) {
            console.error("Failed to adjust stock:", error);

            setDialog({
                isOpen: true,
                title: "Stock Adjustment Failed",
                message:
                    error.response?.data?.detail ??
                    "Gagal melakukan penyesuaian stok.",
                type: "error",
                onConfirm: () => {
                    setDialog((prev) => ({
                        ...prev,
                        isOpen: false,
                        onConfirm: undefined,
                        onCancel: undefined,
                    }));
                },
            });
        }
    };

    return (
        <>
            <div className="p-4 sm:p-6">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-white">
                            Stock Movement
                        </h1>

                        <p className="mt-1 text-sm text-slate-400">
                            Track stock increases and decreases across products.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsAdjustStockOpen(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e3b53b]"
                    >
                        <Plus size={17} />
                        Adjust Stock
                    </button>
                </div>

                {/* Toolbar */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">

                    {/* Search */}
                    <div className="relative flex-1">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                        />

                        <input
                            type="text"
                            placeholder="Search stock movements..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="w-full rounded-lg border border-[#292929] bg-[#111113] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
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
                                        setFilterType("all");
                                        setCurrentPage(1);
                                        setIsFilterOpen(false);
                                    }}
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterType === "all"
                                        ? "bg-[#d9a928]/10 text-[#d9a928]"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    All Movements
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setFilterType("increase");
                                        setCurrentPage(1);
                                        setIsFilterOpen(false);
                                    }}
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterType === "increase"
                                        ? "bg-emerald-500/10 text-emerald-400"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    Increase
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setFilterType("decrease");
                                        setCurrentPage(1);
                                        setIsFilterOpen(false);
                                    }}
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterType === "decrease"
                                        ? "bg-red-500/10 text-red-400"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    Decrease
                                </button>

                            </div>
                        )}
                    </div>

                </div>

                {/* Table */}
                <div className="mt-4">
                    <StockMovementTable
                        movements={movements}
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

            </div>

            <Modal
                open={isAdjustStockOpen}
                onClose={() => setIsAdjustStockOpen(false)}
                title="Adjust Stock"
                description="Increase or decrease product stock."
            >
                <div className="p-6">
                    <StockMovementForm
                        onCancel={() => setIsAdjustStockOpen(false)}
                        onSubmit={handleAdjustStock}
                    />
                </div>
            </Modal>
            <DialogBox
                isOpen={dialog.isOpen}
                title={dialog.title}
                message={dialog.message}
                type={dialog.type}
                onConfirm={dialog.onConfirm}
                onCancel={dialog.onCancel}
            />
        </>
    );
};

export default StockMovement;