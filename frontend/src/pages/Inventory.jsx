import { useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import InventoryTable from "../components/inventory/InventoryTable";
import InventoryDetail from "../components/inventory/InventoryDetail";
import Pagination from "../components/common/Pagination";
import Modal from "../components/common/Modal";
import { fetchInventory, fetchInventoryDetail } from "../services/inventoryService";

const Inventory = () => {
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [selectedInventory, setSelectedInventory] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1); //pagination
    const [inventory, setInventory] = useState([]);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    const handleView = async (inv) => {
        const detail = await fetchInventoryDetail(inv.product_id);

        setSelectedInventory(detail);
        setIsDetailOpen(true);
    };

    const handleSearchChange = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleFilterChange = (value) => {
        setFilterStatus(value);
        setCurrentPage(1);
        setIsFilterOpen(false);
    };

    useEffect(() => {
        const loadInventory = async () => {
            const response = await fetchInventory(
                currentPage,
                5,
                search,
                filterStatus
            );

            setInventory(response.items);
            setTotalPages(response.total_pages);
            setTotal(response.total);
        };

        loadInventory();
    }, [currentPage, search, filterStatus]);

    return (
        <>
            <div className="p-4 sm:p-6 lg:p-8">
                {/* Header */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-white">
                            Inventory
                        </h1>

                        <p className="mt-1 text-sm text-slate-400">
                            Manage inventory stock inventory
                        </p>
                    </div>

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
                            value={search}
                            onChange={(event) =>
                                handleSearchChange(event.target.value)
                            }
                            placeholder="Search inventory..."
                            className="w-full rounded-lg border border-[#292929] bg-[#111113] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#5b4618]"
                        />
                    </div>

                    {/* Filter */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setIsFilterOpen((current) => !current)
                            }
                            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-[#5b4618] hover:text-[#d9a928] sm:w-auto"
                        >
                            <SlidersHorizontal size={17} />
                            Filter
                        </button>

                        {isFilterOpen && (
                            <div className="absolute right-0 z-20 mt-2 w-48 rounded-xl border border-[#292929] bg-[#111113] p-2 shadow-xl">
                                <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                                    Availability
                                </p>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleFilterChange("all")
                                    }
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "all"
                                        ? "bg-[#d9a928]/10 text-[#d9a928]"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    All Inventory
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleFilterChange("available")
                                    }
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "available"
                                        ? "bg-emerald-500/10 text-emerald-400"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    Available
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleFilterChange("empty")
                                    }
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "empty"
                                        ? "bg-red-500/10 text-red-400"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    Empty Stock
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product List */}
                <div className="mt-5">
                    <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                        <InventoryTable
                            inventory={inventory}
                            onView={handleView}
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

                    <Modal
                        open={isDetailOpen}
                        onClose={() => {
                            setIsDetailOpen(false);
                            setSelectedInventory(null);
                        }}
                        title="Inventory Detail"
                        description="View current stock and recent stock movements."
                        maxWidth="max-w-3xl"
                    >
                        <InventoryDetail
                            inventory={selectedInventory}
                            onClose={() => {
                                setIsDetailOpen(false);
                                setSelectedInventory(null);
                            }}
                        />
                    </Modal>
                </div>
            </div>

        </>
    );
};

export default Inventory;