import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import InventoryTable from "../components/inventory/InventoryTable";
import InventoryDetail from "../components/inventory/InventoryDetails";
import Pagination from "../components/common/Pagination";
import Modal from "../components/common/Modal";

const Inventory = () => {
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [selectedInventory, setSelectedInventory] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1); //pagination

    const inventory = [
        {
            name: "Logitech MX Master 3S",
            on_hand: 42,
            available: 37,
        },
        {
            name: "Keychron K8 Pro",
            on_hand: 27,
            available: 23,
        },
        {
            name: "Anker 565 USB-C Hub",
            on_hand: 18,
            available: 15,
        },
        {
            name: "Samsung T7 Shield 1TB",
            on_hand: 31,
            available: 26,
        },
        {
            name: "Kingston DataTraveler 128GB",
            on_hand: 76,
            available: 68,
        },
        {
            name: "WD Blue SN580 1TB",
            on_hand: 14,
            available: 10,
        },
        {
            name: "Corsair Vengeance 16GB DDR5",
            on_hand: 23,
            available: 19,
        },
        {
            name: "ASUS Prime B650M-A",
            on_hand: 9,
            available: 7,
        },
        {
            name: "AMD Ryzen 5 7600",
            on_hand: 12,
            available: 9,
        },
        {
            name: "Intel Core i5-14400F",
            on_hand: 8,
            available: 5,
        },
        {
            name: "AOC 24G2SP 24-inch",
            on_hand: 16,
            available: 13,
        },
        {
            name: "LG UltraGear 27GR75Q",
            on_hand: 7,
            available: 4,
        },
        {
            name: "Dell P2422H",
            on_hand: 11,
            available: 8,
        },
        {
            name: "Epson L3250",
            on_hand: 5,
            available: 3,
        },
        {
            name: "Canon PIXMA G3730",
            on_hand: 4,
            available: 2,
        },
        {
            name: "Brother HL-L3240CDW",
            on_hand: 0,
            available: 0,
        },
        {
            name: "TP-Link Archer AX23",
            on_hand: 19,
            available: 15,
        },
        {
            name: "Ubiquiti UniFi U6 Lite",
            on_hand: 6,
            available: 4,
        },
        {
            name: "MikroTik hAP ax2",
            on_hand: 13,
            available: 10,
        },
        {
            name: "APC Back-UPS 650VA",
            on_hand: 10,
            available: 8,
        },
        {
            name: "Belkin Surge Protector 6-Port",
            on_hand: 28,
            available: 24,
        },
        {
            name: "UGREEN 100W GaN Charger",
            on_hand: 35,
            available: 30,
        },
        {
            name: "Baseus 100W USB-C Cable",
            on_hand: 64,
            available: 56,
        },
        {
            name: "Vention HDMI 2.1 Cable 2M",
            on_hand: 47,
            available: 41,
        },
        {
            name: "Belkin USB-C to Lightning Cable",
            on_hand: 21,
            available: 17,
        },
        {
            name: "JBL Tune 770NC",
            on_hand: 17,
            available: 13,
        },
        {
            name: "Sony WH-CH520",
            on_hand: 25,
            available: 21,
        },
        {
            name: "Razer BlackShark V2 X",
            on_hand: 9,
            available: 6,
        },
        {
            name: "SteelSeries QcK Large",
            on_hand: 32,
            available: 27,
        },
        {
            name: "Logitech C920 HD Pro",
            on_hand: 0,
            available: 0,
        },
    ];

    const filteredInventory = inventory.filter((inv) => {
        const keyword = search.toLowerCase().trim();

        const matchesSearch =
            !keyword ||
            inv.name.toLowerCase().includes(keyword) ||
            String(inv.on_hand).includes(keyword) ||
            String(inv.available).includes(keyword);

        const matchesStatus =
            filterStatus === "all" ||
            (filterStatus === "empty" && inv.available === 0) ||
            (filterStatus === "available" && inv.available > 0);

        return matchesSearch && matchesStatus;
    });

    const itemsPerPage = 5;

    const totalPages = Math.ceil(
        filteredInventory.length / itemsPerPage
    );

    const paginatedInventory = filteredInventory.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleView = (inv) => {
        setSelectedInventory(inv);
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
                            inventory={paginatedInventory}
                            onView={handleView}
                        />
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-4 overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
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