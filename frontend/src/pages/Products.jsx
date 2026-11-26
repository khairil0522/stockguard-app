import { useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import Modal from "../components/common/Modal";
import ProductForm from "../components/products/ProductForm";
import ProductTable from "../components/products/ProductTable";
import Pagination from "../components/common/Pagination";
import ProductDetails from "../components/products/ProductDetails";

const Products = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1); //pagination

    const products = [
        {
            id: 1,
            name: "Logitech MX Master 3S",
            sku: "LOG-MX3S-BLK",
            category: "Accessories",
            stock: 42,
            status: "Active",
        },
        {
            id: 2,
            name: "Keychron K8 Pro",
            sku: "KEY-K8P-RGB",
            category: "Accessories",
            stock: 27,
            status: "Active",
        },
        {
            id: 3,
            name: "Anker 565 USB-C Hub",
            sku: "ANK-565-HUB",
            category: "Accessories",
            stock: 18,
            status: "Active",
        },
        {
            id: 4,
            name: "Samsung T7 Shield 1TB",
            sku: "SAM-T7S-1TB",
            category: "Storage",
            stock: 31,
            status: "Active",
        },
        {
            id: 5,
            name: "Kingston DataTraveler 128GB",
            sku: "KIN-DT-128G",
            category: "Storage",
            stock: 76,
            status: "Active",
        },
        {
            id: 6,
            name: "WD Blue SN580 1TB",
            sku: "WDB-SN580-1T",
            category: "Storage",
            stock: 14,
            status: "Active",
        },
        {
            id: 7,
            name: "Corsair Vengeance 16GB DDR5",
            sku: "COR-VEN-16D5",
            category: "Components",
            stock: 23,
            status: "Active",
        },
        {
            id: 8,
            name: "ASUS Prime B650M-A",
            sku: "ASU-B650M-A",
            category: "Components",
            stock: 9,
            status: "Active",
        },
        {
            id: 9,
            name: "AMD Ryzen 5 7600",
            sku: "AMD-R5-7600",
            category: "Processors",
            stock: 12,
            status: "Active",
        },
        {
            id: 10,
            name: "Intel Core i5-14400F",
            sku: "INT-I5-144F",
            category: "Processors",
            stock: 8,
            status: "Active",
        },
        {
            id: 11,
            name: "AOC 24G2SP 24-inch",
            sku: "AOC-24G2SP",
            category: "Monitors",
            stock: 16,
            status: "Active",
        },
        {
            id: 12,
            name: "LG UltraGear 27GR75Q",
            sku: "LG-27GR75Q",
            category: "Monitors",
            stock: 7,
            status: "Active",
        },
        {
            id: 13,
            name: "Dell P2422H",
            sku: "DEL-P2422H",
            category: "Monitors",
            stock: 11,
            status: "Active",
        },
        {
            id: 14,
            name: "Epson L3250",
            sku: "EPS-L3250",
            category: "Printers",
            stock: 5,
            status: "Active",
        },
        {
            id: 15,
            name: "Canon PIXMA G3730",
            sku: "CAN-G3730",
            category: "Printers",
            stock: 4,
            status: "Active",
        },
        {
            id: 16,
            name: "Brother HL-L3240CDW",
            sku: "BRO-L3240CD",
            category: "Printers",
            stock: 0,
            status: "Inactive",
        },
        {
            id: 17,
            name: "TP-Link Archer AX23",
            sku: "TPL-AX23-AX",
            category: "Networking",
            stock: 19,
            status: "Active",
        },
        {
            id: 18,
            name: "Ubiquiti UniFi U6 Lite",
            sku: "UBQ-U6-LITE",
            category: "Networking",
            stock: 6,
            status: "Active",
        },
        {
            id: 19,
            name: "MikroTik hAP ax2",
            sku: "MIK-HAP-AX2",
            category: "Networking",
            stock: 13,
            status: "Active",
        },
        {
            id: 20,
            name: "APC Back-UPS 650VA",
            sku: "APC-BK650-AS",
            category: "Power",
            stock: 10,
            status: "Active",
        },
        {
            id: 21,
            name: "Belkin Surge Protector 6-Port",
            sku: "BEL-SP6-001",
            category: "Power",
            stock: 28,
            status: "Active",
        },
        {
            id: 22,
            name: "UGREEN 100W GaN Charger",
            sku: "UGR-GAN100W",
            category: "Power",
            stock: 35,
            status: "Active",
        },
        {
            id: 23,
            name: "Baseus 100W USB-C Cable",
            sku: "BAS-CBL100W",
            category: "Cables",
            stock: 64,
            status: "Active",
        },
        {
            id: 24,
            name: "Vention HDMI 2.1 Cable 2M",
            sku: "VEN-HDMI21-2M",
            category: "Cables",
            stock: 47,
            status: "Active",
        },
        {
            id: 25,
            name: "Belkin USB-C to Lightning Cable",
            sku: "BEL-USBC-LTG",
            category: "Cables",
            stock: 21,
            status: "Active",
        },
        {
            id: 26,
            name: "JBL Tune 770NC",
            sku: "JBL-T770NC-BLK",
            category: "Audio",
            stock: 17,
            status: "Active",
        },
        {
            id: 27,
            name: "Sony WH-CH520",
            sku: "SNY-WHCH520",
            category: "Audio",
            stock: 25,
            status: "Active",
        },
        {
            id: 28,
            name: "Razer BlackShark V2 X",
            sku: "RAZ-BSV2X-BLK",
            category: "Gaming",
            stock: 9,
            status: "Active",
        },
        {
            id: 29,
            name: "SteelSeries QcK Large",
            sku: "STL-QCK-LRG",
            category: "Gaming",
            stock: 32,
            status: "Active",
        },
        {
            id: 30,
            name: "Logitech C920 HD Pro",
            sku: "LOG-C920-PRO",
            category: "Webcams",
            stock: 0,
            status: "Inactive",
        },
    ];

    const selectProduct = {
        id: "730446ea-5076-48ce-bc35-44ef02fd1be7",
        sku: "TES-APA-002",
        name: "Barang Bagus Sekali",
        description: "Ini Barang Bagus Sangat",
        unit_price: 350000,
        is_active: true,
        image_url: "/products/test-product.png",
        inventory: {
            on_hand: 209,
            reserved_qty: 0,
            available_qty: 209,
        },
    };

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const filteredProducts = products.filter((product) => {
        const keyword = search.toLowerCase().trim();

        const matchesSearch =
            !keyword ||
            product.name.toLowerCase().includes(keyword) ||
            product.sku.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);

        const matchesStatus =
            filterStatus === "all" ||
            product.status.toLowerCase() === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const itemsPerPage = 5;

    const totalPages = Math.ceil(
        filteredProducts.length / itemsPerPage
    );

    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleView = (product) => {
        console.log("View product:", product);
    };

    const handleEdit = (product) => {
        setSelectedProduct(product);
        setIsEditOpen(true);
    };

    const handleDelete = (product) => {
        console.log("Delete product:", product);
    };

    return (
        <>
            <div className="p-4 sm:p-6 lg:p-8">
                {/* Header */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-white">
                            Products
                        </h1>

                        <p className="mt-1 text-sm text-slate-400">
                            Manage products and inventory items.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:brightness-110 sm:w-auto"
                    >
                        <Plus size={18} />
                        Add Product
                    </button>
                </div>

                {/* Toolbar */}
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                        />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="h-11 w-full rounded-lg border border-[#292929] bg-[#111113] pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
                        />
                    </div>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#292929] bg-[#111113] px-4 text-sm text-slate-300 transition hover:border-[#5b4618] hover:text-white"
                        >
                            <SlidersHorizontal size={17} />
                            Filter
                        </button>

                        {isFilterOpen && (
                            <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl border border-[#292929] bg-[#0d0d0e] p-4 shadow-2xl">
                                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Status
                                </p>

                                <div className="space-y-2">
                                    <button
                                        type="button"
                                        onClick={() => setFilterStatus("all")}
                                        className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "all"
                                            ? "bg-[#5b4618] text-[#d9a928]"
                                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        All Status
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setFilterStatus("active")}
                                        className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "active"
                                            ? "bg-[#5b4618] text-[#d9a928]"
                                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        Active
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setFilterStatus("inactive")}
                                        className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${filterStatus === "inactive"
                                            ? "bg-[#5b4618] text-[#d9a928]"
                                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        Inactive
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product List */}
                <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
                    <ProductTable
                        products={paginatedProducts}
                        onView={(product) => {
                            setSelectedProduct(product);
                            setIsDetailOpen(true);
                        }}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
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
            </div>

            {/* Add Product */}
            {isModalOpen && (
                <Modal
                    open={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Add Product"
                    description="Add a new product to StockGuard."
                >
                    <ProductForm
                        onClose={() => setIsModalOpen(false)}
                    />
                </Modal>
            )}

            {isEditOpen && (
                <Modal
                    open={isEditOpen}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedProduct(null);
                    }}
                    title="Edit Product"
                    description="Update product information."
                >
                    <ProductForm
                        product={selectedProduct}
                        onClose={() => {
                            setIsEditOpen(false);
                            setSelectedProduct(null);
                        }}
                    />
                </Modal>
            )}

            {isDetailOpen && (<Modal
                open={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedProduct(null);
                }}
                title="Product Detail"
                description="View product information and inventory."
                maxWidth="max-w-3xl"
            >
                <ProductDetails
                    product={selectedProduct}
                    onClose={() => {
                        setIsDetailOpen(false);
                        setSelectedProduct(null);
                    }}
                />
            `   </Modal>
            )}

        </>
    );
};

export default Products;