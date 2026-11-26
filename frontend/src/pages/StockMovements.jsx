import { useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import StockMovementTable from "../components/stock_movement/StockMovementTable";
import StockMovementForm from "../components/stock_movement/StockMovementForm";
import Pagination from "../components/common/Pagination";
import Modal from "../components/common/Modal";

const movements = [
    // Logitech MX Master 3S
    {
        id: 1,
        product: "Logitech MX Master 3S",
        type: "increase",
        quantity: 20,
        reason: "New stock received",
        date: "Nov 20, 2026 09:14",
    },
    {
        id: 2,
        product: "Logitech MX Master 3S",
        type: "decrease",
        quantity: 5,
        reason: "Stock issued for order",
        date: "Nov 22, 2026 14:27",
    },
    {
        id: 3,
        product: "Logitech MX Master 3S",
        type: "increase",
        quantity: 7,
        reason: "Stock replenishment",
        date: "Nov 25, 2026 10:32",
    },

    // Keychron K8 Pro
    {
        id: 4,
        product: "Keychron K8 Pro",
        type: "increase",
        quantity: 15,
        reason: "New stock received",
        date: "Nov 18, 2026 11:08",
    },
    {
        id: 5,
        product: "Keychron K8 Pro",
        type: "decrease",
        quantity: 4,
        reason: "Stock issued for order",
        date: "Nov 21, 2026 16:42",
    },
    {
        id: 6,
        product: "Keychron K8 Pro",
        type: "increase",
        quantity: 6,
        reason: "Supplier replenishment",
        date: "Nov 24, 2026 09:51",
    },

    // Anker 565 USB-C Hub
    {
        id: 7,
        product: "Anker 565 USB-C Hub",
        type: "increase",
        quantity: 10,
        reason: "New stock received",
        date: "Nov 17, 2026 10:21",
    },
    {
        id: 8,
        product: "Anker 565 USB-C Hub",
        type: "decrease",
        quantity: 3,
        reason: "Customer order fulfilled",
        date: "Nov 20, 2026 13:16",
    },
    {
        id: 9,
        product: "Anker 565 USB-C Hub",
        type: "decrease",
        quantity: 2,
        reason: "Stock issued for order",
        date: "Nov 23, 2026 15:38",
    },

    // Samsung T7 Shield 1TB
    {
        id: 10,
        product: "Samsung T7 Shield 1TB",
        type: "increase",
        quantity: 18,
        reason: "Purchase order received",
        date: "Nov 16, 2026 09:42",
    },
    {
        id: 11,
        product: "Samsung T7 Shield 1TB",
        type: "decrease",
        quantity: 6,
        reason: "Stock issued for order",
        date: "Nov 19, 2026 11:54",
    },
    {
        id: 12,
        product: "Samsung T7 Shield 1TB",
        type: "decrease",
        quantity: 4,
        reason: "Customer order fulfilled",
        date: "Nov 23, 2026 14:11",
    },

    // Kingston DataTraveler 128GB
    {
        id: 13,
        product: "Kingston DataTraveler 128GB",
        type: "increase",
        quantity: 30,
        reason: "New stock received",
        date: "Nov 15, 2026 08:47",
    },
    {
        id: 14,
        product: "Kingston DataTraveler 128GB",
        type: "decrease",
        quantity: 12,
        reason: "Bulk order fulfilled",
        date: "Nov 20, 2026 15:23",
    },
    {
        id: 15,
        product: "Kingston DataTraveler 128GB",
        type: "increase",
        quantity: 18,
        reason: "Stock replenishment",
        date: "Nov 24, 2026 10:18",
    },

    // WD Blue SN580 1TB
    {
        id: 16,
        product: "WD Blue SN580 1TB",
        type: "increase",
        quantity: 12,
        reason: "New stock received",
        date: "Nov 14, 2026 13:05",
    },
    {
        id: 17,
        product: "WD Blue SN580 1TB",
        type: "decrease",
        quantity: 5,
        reason: "Stock issued for order",
        date: "Nov 18, 2026 16:12",
    },
    {
        id: 18,
        product: "WD Blue SN580 1TB",
        type: "decrease",
        quantity: 3,
        reason: "Customer order fulfilled",
        date: "Nov 22, 2026 11:36",
    },

    // Corsair Vengeance 16GB DDR5
    {
        id: 19,
        product: "Corsair Vengeance 16GB DDR5",
        type: "increase",
        quantity: 16,
        reason: "New stock received",
        date: "Nov 13, 2026 09:26",
    },
    {
        id: 20,
        product: "Corsair Vengeance 16GB DDR5",
        type: "decrease",
        quantity: 5,
        reason: "Stock issued for order",
        date: "Nov 17, 2026 14:48",
    },
    {
        id: 21,
        product: "Corsair Vengeance 16GB DDR5",
        type: "decrease",
        quantity: 4,
        reason: "Customer order fulfilled",
        date: "Nov 21, 2026 10:07",
    },

    // ASUS Prime B650M-A
    {
        id: 22,
        product: "ASUS Prime B650M-A",
        type: "increase",
        quantity: 8,
        reason: "Purchase order received",
        date: "Nov 12, 2026 10:15",
    },
    {
        id: 23,
        product: "ASUS Prime B650M-A",
        type: "decrease",
        quantity: 3,
        reason: "Stock issued for order",
        date: "Nov 17, 2026 13:42",
    },
    {
        id: 24,
        product: "ASUS Prime B650M-A",
        type: "increase",
        quantity: 4,
        reason: "Stock replenishment",
        date: "Nov 23, 2026 09:33",
    },

    // AMD Ryzen 5 7600
    {
        id: 25,
        product: "AMD Ryzen 5 7600",
        type: "increase",
        quantity: 10,
        reason: "New stock received",
        date: "Nov 11, 2026 08:56",
    },
    {
        id: 26,
        product: "AMD Ryzen 5 7600",
        type: "decrease",
        quantity: 4,
        reason: "Customer order fulfilled",
        date: "Nov 16, 2026 15:17",
    },
    {
        id: 27,
        product: "AMD Ryzen 5 7600",
        type: "decrease",
        quantity: 2,
        reason: "Stock issued for order",
        date: "Nov 20, 2026 12:41",
    },

    // Intel Core i5-14400F
    {
        id: 28,
        product: "Intel Core i5-14400F",
        type: "increase",
        quantity: 8,
        reason: "New stock received",
        date: "Nov 10, 2026 11:24",
    },
    {
        id: 29,
        product: "Intel Core i5-14400F",
        type: "decrease",
        quantity: 3,
        reason: "Stock issued for order",
        date: "Nov 15, 2026 14:06",
    },
    {
        id: 30,
        product: "Intel Core i5-14400F",
        type: "decrease",
        quantity: 2,
        reason: "Customer order fulfilled",
        date: "Nov 21, 2026 16:29",
    },

    // AOC 24G2SP 24-inch
    {
        id: 31,
        product: "AOC 24G2SP 24-inch",
        type: "increase",
        quantity: 10,
        reason: "New stock received",
        date: "Nov 09, 2026 09:18",
    },
    {
        id: 32,
        product: "AOC 24G2SP 24-inch",
        type: "decrease",
        quantity: 3,
        reason: "Stock issued for order",
        date: "Nov 14, 2026 13:37",
    },
    {
        id: 33,
        product: "AOC 24G2SP 24-inch",
        type: "decrease",
        quantity: 2,
        reason: "Customer order fulfilled",
        date: "Nov 20, 2026 15:42",
    },

    // LG UltraGear 27GR75Q
    {
        id: 34,
        product: "LG UltraGear 27GR75Q",
        type: "increase",
        quantity: 7,
        reason: "Purchase order received",
        date: "Nov 08, 2026 10:11",
    },
    {
        id: 35,
        product: "LG UltraGear 27GR75Q",
        type: "decrease",
        quantity: 2,
        reason: "Stock issued for order",
        date: "Nov 13, 2026 14:23",
    },
    {
        id: 36,
        product: "LG UltraGear 27GR75Q",
        type: "decrease",
        quantity: 1,
        reason: "Customer order fulfilled",
        date: "Nov 19, 2026 11:08",
    },

    // Dell P2422H
    {
        id: 37,
        product: "Dell P2422H",
        type: "increase",
        quantity: 9,
        reason: "New stock received",
        date: "Nov 07, 2026 09:46",
    },
    {
        id: 38,
        product: "Dell P2422H",
        type: "decrease",
        quantity: 3,
        reason: "Stock issued for order",
        date: "Nov 12, 2026 16:17",
    },
    {
        id: 39,
        product: "Dell P2422H",
        type: "increase",
        quantity: 5,
        reason: "Stock replenishment",
        date: "Nov 22, 2026 10:54",
    },

    // Epson L3250
    {
        id: 40,
        product: "Epson L3250",
        type: "increase",
        quantity: 6,
        reason: "New stock received",
        date: "Nov 06, 2026 13:21",
    },
    {
        id: 41,
        product: "Epson L3250",
        type: "decrease",
        quantity: 2,
        reason: "Customer order fulfilled",
        date: "Nov 15, 2026 10:43",
    },
    {
        id: 42,
        product: "Epson L3250",
        type: "decrease",
        quantity: 1,
        reason: "Stock issued for order",
        date: "Nov 23, 2026 15:06",
    },

    // Canon PIXMA G3730
    {
        id: 43,
        product: "Canon PIXMA G3730",
        type: "increase",
        quantity: 5,
        reason: "Purchase order received",
        date: "Nov 05, 2026 11:32",
    },
    {
        id: 44,
        product: "Canon PIXMA G3730",
        type: "decrease",
        quantity: 2,
        reason: "Stock issued for order",
        date: "Nov 14, 2026 14:51",
    },
    {
        id: 45,
        product: "Canon PIXMA G3730",
        type: "decrease",
        quantity: 1,
        reason: "Customer order fulfilled",
        date: "Nov 21, 2026 09:27",
    },

    // Brother HL-L3240CDW
    {
        id: 46,
        product: "Brother HL-L3240CDW",
        type: "increase",
        quantity: 4,
        reason: "New stock received",
        date: "Nov 04, 2026 08:52",
    },
    {
        id: 47,
        product: "Brother HL-L3240CDW",
        type: "decrease",
        quantity: 2,
        reason: "Customer order fulfilled",
        date: "Nov 10, 2026 13:18",
    },
    {
        id: 48,
        product: "Brother HL-L3240CDW",
        type: "decrease",
        quantity: 2,
        reason: "Stock issued for order",
        date: "Nov 18, 2026 16:03",
    },

    // TP-Link Archer AX23
    {
        id: 49,
        product: "TP-Link Archer AX23",
        type: "increase",
        quantity: 12,
        reason: "New stock received",
        date: "Nov 03, 2026 10:24",
    },
    {
        id: 50,
        product: "TP-Link Archer AX23",
        type: "decrease",
        quantity: 4,
        reason: "Stock issued for order",
        date: "Nov 11, 2026 15:36",
    },
    {
        id: 51,
        product: "TP-Link Archer AX23",
        type: "decrease",
        quantity: 2,
        reason: "Customer order fulfilled",
        date: "Nov 19, 2026 11:52",
    },

    // Ubiquiti UniFi U6 Lite
    {
        id: 52,
        product: "Ubiquiti UniFi U6 Lite",
        type: "increase",
        quantity: 6,
        reason: "Purchase order received",
        date: "Nov 02, 2026 09:37",
    },
    {
        id: 53,
        product: "Ubiquiti UniFi U6 Lite",
        type: "decrease",
        quantity: 2,
        reason: "Stock issued for order",
        date: "Nov 09, 2026 14:12",
    },
    {
        id: 54,
        product: "Ubiquiti UniFi U6 Lite",
        type: "increase",
        quantity: 3,
        reason: "Stock replenishment",
        date: "Nov 20, 2026 10:46",
    },

    // MikroTik hAP ax2
    {
        id: 55,
        product: "MikroTik hAP ax2",
        type: "increase",
        quantity: 9,
        reason: "New stock received",
        date: "Nov 01, 2026 11:15",
    },
    {
        id: 56,
        product: "MikroTik hAP ax2",
        type: "decrease",
        quantity: 3,
        reason: "Customer order fulfilled",
        date: "Nov 08, 2026 16:27",
    },
    {
        id: 57,
        product: "MikroTik hAP ax2",
        type: "decrease",
        quantity: 2,
        reason: "Stock issued for order",
        date: "Nov 17, 2026 12:34",
    },

    // APC Back-UPS 650VA
    {
        id: 58,
        product: "APC Back-UPS 650VA",
        type: "increase",
        quantity: 8,
        reason: "New stock received",
        date: "Oct 30, 2026 09:48",
    },
    {
        id: 59,
        product: "APC Back-UPS 650VA",
        type: "decrease",
        quantity: 3,
        reason: "Stock issued for order",
        date: "Nov 07, 2026 13:52",
    },
    {
        id: 60,
        product: "APC Back-UPS 650VA",
        type: "increase",
        quantity: 5,
        reason: "Stock replenishment",
        date: "Nov 18, 2026 10:19",
    },

    // Belkin Surge Protector 6-Port
    {
        id: 61,
        product: "Belkin Surge Protector 6-Port",
        type: "increase",
        quantity: 20,
        reason: "New stock received",
        date: "Oct 29, 2026 14:17",
    },
    {
        id: 62,
        product: "Belkin Surge Protector 6-Port",
        type: "decrease",
        quantity: 7,
        reason: "Bulk order fulfilled",
        date: "Nov 06, 2026 15:41",
    },
    {
        id: 63,
        product: "Belkin Surge Protector 6-Port",
        type: "decrease",
        quantity: 5,
        reason: "Stock issued for order",
        date: "Nov 16, 2026 11:26",
    },

    // UGREEN 100W GaN Charger
    {
        id: 64,
        product: "UGREEN 100W GaN Charger",
        type: "increase",
        quantity: 25,
        reason: "New stock received",
        date: "Oct 28, 2026 10:07",
    },
    {
        id: 65,
        product: "UGREEN 100W GaN Charger",
        type: "decrease",
        quantity: 8,
        reason: "Bulk order fulfilled",
        date: "Nov 05, 2026 14:33",
    },
    {
        id: 66,
        product: "UGREEN 100W GaN Charger",
        type: "decrease",
        quantity: 5,
        reason: "Customer order fulfilled",
        date: "Nov 15, 2026 09:58",
    },

    // Baseus 100W USB-C Cable
    {
        id: 67,
        product: "Baseus 100W USB-C Cable",
        type: "increase",
        quantity: 40,
        reason: "New stock received",
        date: "Oct 27, 2026 08:43",
    },
    {
        id: 68,
        product: "Baseus 100W USB-C Cable",
        type: "decrease",
        quantity: 15,
        reason: "Bulk order fulfilled",
        date: "Nov 03, 2026 13:29",
    },
    {
        id: 69,
        product: "Baseus 100W USB-C Cable",
        type: "increase",
        quantity: 20,
        reason: "Stock replenishment",
        date: "Nov 19, 2026 10:12",
    },

    // Vention HDMI 2.1 Cable 2M
    {
        id: 70,
        product: "Vention HDMI 2.1 Cable 2M",
        type: "increase",
        quantity: 30,
        reason: "New stock received",
        date: "Oct 26, 2026 11:04",
    },
    {
        id: 71,
        product: "Vention HDMI 2.1 Cable 2M",
        type: "decrease",
        quantity: 10,
        reason: "Stock issued for order",
        date: "Nov 02, 2026 15:26",
    },
    {
        id: 72,
        product: "Vention HDMI 2.1 Cable 2M",
        type: "decrease",
        quantity: 6,
        reason: "Customer order fulfilled",
        date: "Nov 13, 2026 12:18",
    },

    // Belkin USB-C to Lightning Cable
    {
        id: 73,
        product: "Belkin USB-C to Lightning Cable",
        type: "increase",
        quantity: 18,
        reason: "Purchase order received",
        date: "Oct 25, 2026 09:31",
    },
    {
        id: 74,
        product: "Belkin USB-C to Lightning Cable",
        type: "decrease",
        quantity: 7,
        reason: "Customer order fulfilled",
        date: "Nov 01, 2026 14:47",
    },
    {
        id: 75,
        product: "Belkin USB-C to Lightning Cable",
        type: "decrease",
        quantity: 4,
        reason: "Stock issued for order",
        date: "Nov 12, 2026 10:56",
    },

    // JBL Tune 770NC
    {
        id: 76,
        product: "JBL Tune 770NC",
        type: "increase",
        quantity: 12,
        reason: "New stock received",
        date: "Oct 24, 2026 13:15",
    },
    {
        id: 77,
        product: "JBL Tune 770NC",
        type: "decrease",
        quantity: 4,
        reason: "Stock issued for order",
        date: "Nov 04, 2026 16:22",
    },
    {
        id: 78,
        product: "JBL Tune 770NC",
        type: "decrease",
        quantity: 3,
        reason: "Customer order fulfilled",
        date: "Nov 14, 2026 11:39",
    },

    // Sony WH-CH520
    {
        id: 79,
        product: "Sony WH-CH520",
        type: "increase",
        quantity: 20,
        reason: "New stock received",
        date: "Oct 23, 2026 10:28",
    },
    {
        id: 80,
        product: "Sony WH-CH520",
        type: "decrease",
        quantity: 8,
        reason: "Bulk order fulfilled",
        date: "Oct 31, 2026 14:18",
    },
    {
        id: 81,
        product: "Sony WH-CH520",
        type: "decrease",
        quantity: 5,
        reason: "Customer order fulfilled",
        date: "Nov 10, 2026 15:07",
    },

    // Razer BlackShark V2 X
    {
        id: 82,
        product: "Razer BlackShark V2 X",
        type: "increase",
        quantity: 10,
        reason: "New stock received",
        date: "Oct 22, 2026 09:17",
    },
    {
        id: 83,
        product: "Razer BlackShark V2 X",
        type: "decrease",
        quantity: 3,
        reason: "Stock issued for order",
        date: "Nov 01, 2026 13:42",
    },
    {
        id: 84,
        product: "Razer BlackShark V2 X",
        type: "decrease",
        quantity: 2,
        reason: "Customer order fulfilled",
        date: "Nov 09, 2026 16:11",
    },

    // SteelSeries QcK Large
    {
        id: 85,
        product: "SteelSeries QcK Large",
        type: "increase",
        quantity: 20,
        reason: "New stock received",
        date: "Oct 21, 2026 11:36",
    },
    {
        id: 86,
        product: "SteelSeries QcK Large",
        type: "decrease",
        quantity: 6,
        reason: "Stock issued for order",
        date: "Oct 29, 2026 15:24",
    },
    {
        id: 87,
        product: "SteelSeries QcK Large",
        type: "increase",
        quantity: 10,
        reason: "Stock replenishment",
        date: "Nov 11, 2026 09:43",
    },

    // Logitech C920 HD Pro
    {
        id: 88,
        product: "Logitech C920 HD Pro",
        type: "increase",
        quantity: 8,
        reason: "New stock received",
        date: "Oct 20, 2026 10:52",
    },
    {
        id: 89,
        product: "Logitech C920 HD Pro",
        type: "decrease",
        quantity: 5,
        reason: "Customer order fulfilled",
        date: "Oct 28, 2026 14:36",
    },
    {
        id: 90,
        product: "Logitech C920 HD Pro",
        type: "decrease",
        quantity: 3,
        reason: "Stock issued for order",
        date: "Nov 06, 2026 11:17",
    },
];

const StockMovement = () => {
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isAdjustStockOpen, setIsAdjustStockOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredMovements = movements.filter((movement) => {
        const keyword = search.toLowerCase().trim();

        const matchesSearch =
            !keyword ||
            movement.product.toLowerCase().includes(keyword) ||
            movement.reason.toLowerCase().includes(keyword);

        const matchesType =
            filterType === "all" ||
            movement.type === filterType;

        return matchesSearch && matchesType;
    });

    const itemsPerPage = 5;

    const totalPages = Math.ceil(
        filteredMovements.length / itemsPerPage
    );

    const paginatedMovements = filteredMovements.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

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
                        movements={paginatedMovements}
                    />
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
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
                        onSubmit={(data) => {
                            console.log("Adjust Stock:", data);
                            setIsAdjustStockOpen(false);
                        }}
                    />
                </div>
            </Modal>
        </>
    );
};

export default StockMovement;