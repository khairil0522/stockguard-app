
import { useEffect, useState } from "react";
import {
    Search,
    Package,
    X,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    ShoppingBag,
    Sparkles,
} from "lucide-react";

import { getProductCatalog } from "../services/productService";

const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value ?? 0);

const CustomerProducts = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const delay = setTimeout(() => {
            setCurrentPage(1);
        }, 300);

        return () => clearTimeout(delay);
    }, [search]);

    useEffect(() => {
        let isMounted = true;

        const loadProducts = async () => {
            setLoading(true);
            setError("");

            try {
                const data = await getProductCatalog(
                    currentPage,
                    12,
                    search
                );

                if (!isMounted) return;

                setProducts(data.items ?? []);
                setTotalPages(data.total_pages ?? 1);
                setTotal(data.total ?? 0);
            } catch (err) {
                if (!isMounted) return;

                console.error("Failed to load product catalog:", err);
                setError(
                    err.response?.data?.detail ??
                    "Unable to load products. Please try again."
                );
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        loadProducts();

        return () => {
            isMounted = false;
        };
    }, [currentPage, search]);

    const closeDetail = () => setSelectedProduct(null);

    return (
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">
            {/* Hero */}
            <section className="relative mb-8 overflow-hidden rounded-2xl border border-[#3d3219] bg-gradient-to-br from-[#211b0d] via-[#151515] to-[#0d0d0e] p-6 sm:p-9">
                <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#d9a928]/10 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#80651f]/50 bg-[#d9a928]/10 px-3 py-1.5 text-xs font-semibold text-[#e5bd53]">
                        <Sparkles size={14} />
                        STOCKGUARD COLLECTION
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Discover Your
                        <span className="block text-[#d9a928]">
                            Perfect Products.
                        </span>
                    </h1>

                    <p className="mt-3 max-w-lg text-sm leading-6 text-slate-400 sm:text-base">
                        Explore our product collection and find the
                        items you need, all in one place.
                    </p>

                    <div className="mt-6 flex items-center gap-3 text-sm text-slate-400">
                        <ShoppingBag size={17} className="text-[#d9a928]" />
                        <span>{total} products available in catalog</span>
                    </div>
                </div>
            </section>

            {/* Catalog Header */}
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-white">
                        Explore Products
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Find the right product for your needs.
                    </p>
                </div>

                <div className="relative w-full sm:max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search product name or SKU..."
                        className="h-11 w-full rounded-xl border border-[#292929] bg-[#111113] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
                    />
                </div>
            </div>

            {/* Loading */}
            {loading && (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse overflow-hidden rounded-2xl border border-[#292929] bg-[#111113]"
                        >
                            <div className="aspect-[4/3] bg-[#202023]" />
                            <div className="space-y-3 p-4">
                                <div className="h-3 w-1/3 rounded bg-[#292929]" />
                                <div className="h-4 w-3/4 rounded bg-[#292929]" />
                                <div className="h-5 w-1/2 rounded bg-[#292929]" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-8 text-center">
                    <p className="text-sm text-red-400">{error}</p>
                    <button
                        onClick={() => setCurrentPage((page) => page)}
                        className="mt-4 text-sm font-medium text-[#d9a928] hover:underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Empty */}
            {!loading && !error && products.length === 0 && (
                <div className="rounded-2xl border border-[#292929] bg-[#111113] px-6 py-16 text-center">
                    <Package
                        size={42}
                        className="mx-auto text-slate-600"
                    />
                    <h3 className="mt-4 font-semibold text-white">
                        No products found
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                        Try another keyword to find what you are looking for.
                    </p>
                </div>
            )}

            {/* Product Grid */}
            {!loading && !error && products.length > 0 && (
                <>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                        {products.map((product) => (
                            <article
                                key={product.id}
                                className="group overflow-hidden rounded-2xl border border-[#292929] bg-[#111113] transition duration-300 hover:-translate-y-1 hover:border-[#80651f] hover:shadow-xl hover:shadow-black/20"
                            >
                                {/* Product Visual */}
                                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-[#252014] via-[#171717] to-[#101012]">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,169,40,0.12),transparent_65%)]" />

                                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#d9a928]/20 bg-[#d9a928]/10 text-[#d9a928] transition duration-300 group-hover:scale-110">
                                        <Package size={38} strokeWidth={1.3} />
                                    </div>

                                    <span className="absolute left-3 top-3 rounded-md border border-white/10 bg-black/40 px-2 py-1 text-[10px] font-medium tracking-wide text-slate-300">
                                        {product.sku}
                                    </span>

                                    <button
                                        onClick={() => setSelectedProduct(product)}
                                        className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#d9a928] text-black opacity-100 transition hover:bg-[#edc34c] sm:opacity-0 sm:group-hover:opacity-100"
                                        aria-label={`View ${product.name}`}
                                    >
                                        <ArrowUpRight size={18} />
                                    </button>
                                </div>

                                {/* Product Information */}
                                <div className="p-3.5 sm:p-4">
                                    <h3 className="min-h-[40px] text-sm font-semibold leading-5 text-white transition group-hover:text-[#e5bd53]">
                                        {product.name}
                                    </h3>

                                    <p className="mt-3 text-base font-bold text-[#d9a928] sm:text-lg">
                                        {formatRupiah(product.unit_price)}
                                    </p>

                                    <button
                                        onClick={() => setSelectedProduct(product)}
                                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#3d3219] bg-[#d9a928]/5 py-2.5 text-xs font-semibold text-[#e5bd53] transition hover:border-[#d9a928] hover:bg-[#d9a928] hover:text-black"
                                    >
                                        View Details
                                        <ArrowUpRight size={14} />
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-8 flex flex-col gap-4 border-t border-[#292929] pt-5 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-slate-500">
                                Page {currentPage} of {totalPages}
                                <span className="mx-2">•</span>
                                {total} products
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    disabled={currentPage <= 1}
                                    onClick={() =>
                                        setCurrentPage((page) => page - 1)
                                    }
                                    className="flex h-10 items-center gap-1 rounded-lg border border-[#292929] px-3 text-sm text-slate-300 transition hover:border-[#80651f] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <ChevronLeft size={17} />
                                    Previous
                                </button>

                                <span className="flex h-10 min-w-10 items-center justify-center rounded-lg bg-[#d9a928] px-3 text-sm font-bold text-black">
                                    {currentPage}
                                </span>

                                <button
                                    disabled={currentPage >= totalPages}
                                    onClick={() =>
                                        setCurrentPage((page) => page + 1)
                                    }
                                    className="flex h-10 items-center gap-1 rounded-lg border border-[#292929] px-3 text-sm text-slate-300 transition hover:border-[#80651f] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    Next
                                    <ChevronRight size={17} />
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Product Detail Modal */}
            {selectedProduct && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={closeDetail}
                >
                    <div
                        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#3d3219] bg-[#111113] shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={closeDetail}
                            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/40 text-slate-300 transition hover:bg-white/10 hover:text-white"
                            aria-label="Close product details"
                        >
                            <X size={18} />
                        </button>

                        {/* Detail Visual */}
                        <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-[#302714] via-[#191919] to-[#101012] sm:h-60">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,169,40,0.16),transparent_65%)]" />

                            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#d9a928]/30 bg-[#d9a928]/10 text-[#d9a928]">
                                <Package size={48} strokeWidth={1.2} />
                            </div>
                        </div>

                        <div className="p-5 sm:p-7">
                            <span className="inline-flex rounded-md border border-[#80651f]/40 bg-[#d9a928]/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#e5bd53]">
                                {selectedProduct.sku}
                            </span>

                            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                                {selectedProduct.name}
                            </h2>

                            <p className="mt-3 text-2xl font-bold text-[#d9a928]">
                                {formatRupiah(selectedProduct.unit_price)}
                            </p>

                            <div className="my-5 border-t border-[#292929]" />

                            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Product Description
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-300">
                                {selectedProduct.description ||
                                    "No product description available."}
                            </p>

                            <button
                                onClick={closeDetail}
                                className="mt-7 w-full rounded-xl bg-[#d9a928] py-3 text-sm font-bold text-black transition hover:bg-[#edc34c]"
                            >
                                Close Details
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerProducts;
