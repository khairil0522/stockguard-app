import { useState, useEffect } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import Modal from "../components/common/Modal";
import ProductForm from "../components/products/ProductForm";
import ProductTable from "../components/products/ProductTable";
import Pagination from "../components/common/Pagination";
import ProductDetails from "../components/products/ProductDetail";
import { fetchProducts, fetchProductDetail, updateProductStatus } from "../services/productService";
import DialogBox from "../components/common/DialogBox";
import { useAuth } from "../context/AuthContext";

const Products = () => {
    const { hasRole, hasPermission } = useAuth();

    const isGudang = hasRole("GUDANG");
    const isStaging = hasRole("STAGING");
    const isAdmin = hasRole("ADMIN");
    const isSuperadmin = hasRole("SUPERADMIN");

    const canCreate =
        (isStaging || isAdmin || isSuperadmin) &&
        hasPermission("product.create");

    const canUpdate =
        (isGudang || isAdmin || isSuperadmin) &&
        hasPermission("product.update");

    const canDelete =
        (isStaging || isAdmin || isSuperadmin) &&
        hasPermission("product.status");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [reload, setReload] = useState(0)
    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
    });

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);

            try {
                const data = await fetchProducts(
                    currentPage,
                    5,
                    search,
                    filterStatus === "all"
                        ? "all"
                        : filterStatus === "active"
                            ? "Active"
                            : "Inactive"
                );

                setProducts(data.items);
                setTotalPages(data.total_pages);
                setTotal(data.total);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, [currentPage, search, filterStatus, reload]);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const handleView = async (product) => {
        try {
            const detail = await fetchProductDetail(product.id);

            setSelectedProduct(detail);
            console.log(detail)
            setIsDetailOpen(true);
        } catch (error) {
            console.error("Failed to fetch product detail:", error);
        }
    };

    const handleEdit = (product) => {
        setSelectedProduct(product);
        setIsEditOpen(true);
    };

    const handleDelete = (product) => {
        setDialog({
            isOpen: true,
            title: "Deactivate Product",
            message: `Apakah kamu yakin ingin menonaktifkan product "${product.name}"?`,
            type: "confirm",
            onConfirm: async () => {
                try {
                    await updateProductStatus(product.id, false);

                    setReload((prev) => prev + 1);

                    setDialog({
                        isOpen: true,
                        title: "Product Deactivated",
                        message: "Product berhasil dinonaktifkan.",
                        type: "success",
                        onConfirm: () => {
                            setDialog((prev) => ({
                                ...prev,
                                isOpen: false,
                            }));
                        },
                    });
                } catch (error) {
                    setDialog({
                        isOpen: true,
                        title: "Cannot Deactivate Product",
                        message:
                            error.response?.data?.detail ??
                            "Product tidak dapat dinonaktifkan.",
                        type: "error",
                        onConfirm: () => {
                            setDialog({
                                isOpen: false,
                                title: "",
                                message: "",
                                type: "info",
                                onConfirm: undefined,
                                onCancel: undefined,
                            });
                        },
                        onCancel: undefined,
                    });
                }
            },
            onCancel: () => {
                setDialog((prev) => ({
                    ...prev,
                    isOpen: false,
                }));
            },
        });
    };

    const handleReactivate = (product) => {
        setDialog({
            isOpen: true,
            title: "Reactivate Product",
            message: `Apakah kamu yakin ingin mengaktifkan kembali product "${product.name}"?`,
            type: "confirm",
            onConfirm: async () => {
                try {
                    await updateProductStatus(product.id, true);

                    setReload((prev) => prev + 1);

                    setDialog({
                        isOpen: true,
                        title: "Product Reactivated",
                        message: "Product berhasil diaktifkan kembali.",
                        type: "success",
                        onConfirm: () => {
                            setDialog((prev) => ({
                                ...prev,
                                isOpen: false,
                            }));
                        },
                    });
                } catch (error) {
                    setDialog({
                        isOpen: true,
                        title: "Cannot Reactivate Product",
                        message:
                            error.response?.data?.detail ??
                            "Product tidak dapat diaktifkan kembali.",
                        type: "error",
                    });
                }
            },
            onCancel: () => {
                setDialog((prev) => ({
                    ...prev,
                    isOpen: false,
                }));
            },
        });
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

                    {canCreate && (
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:brightness-110 sm:w-auto"
                        >
                            <Plus size={18} />
                            Add Product
                        </button>
                    )}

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
                        products={products}
                        onView={handleView}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onReactivate={handleReactivate}
                        canUpdate={canUpdate}
                        canDelete={canDelete}
                    />
                </div>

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

            {/* Add Product */}
            {canCreate && isModalOpen && (
                <Modal
                    open={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Add Product"
                    description="Add a new product to StockGuard."
                >
                    <ProductForm
                        onClose={() => setIsModalOpen(false)}
                        onSuccess={() => {
                            setReload((prev) => prev + 1);

                            setTimeout(() => {
                                setDialog({
                                    isOpen: true,
                                    title: "Product Created",
                                    message: "Product berhasil dibuat.",
                                    type: "success",
                                });
                            }, 0);
                        }}
                    />
                </Modal>
            )}

            {canUpdate && isEditOpen && (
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
                        onClose={() => setIsEditOpen(false)}
                        onSuccess={() => {
                            setReload((prev) => prev + 1);

                            setTimeout(() => {
                                setDialog({
                                    isOpen: true,
                                    title: "Product Updated",
                                    message: "Product berhasil diperbarui.",
                                    type: "success",
                                });
                            }, 0);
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

export default Products;