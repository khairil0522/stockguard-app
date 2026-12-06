import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { fetchInventoryLov } from "../../services/inventoryService";

export default function StockMovementForm({ onSubmit, onCancel }) {

    const [productSearch, setProductSearch] = useState("");
    const [isProductOpen, setIsProductOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        product_id: "",
        type: "increase",
        quantity: "",
        reason: "",
    });

    const loadProducts = async () => {
        try {
            const data = await fetchInventoryLov();
            setProducts(data);
        } catch (error) {
            console.error("Failed to load products:", error);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        onSubmit({
            product_id: selectedProduct.product_id,
            type: form.type,
            quantity: Number(form.quantity),
            reason: form.reason.trim(),
        });
    };

    const filteredProducts = products.filter((product) => {
        const keyword = productSearch.toLowerCase();

        return (
            product.product_name.toLowerCase().includes(keyword) ||
            product.sku.toLowerCase().includes(keyword)
        );
    });

    return (
        <form onSubmit={handleSubmit}>
            <div className="space-y-5 p-6">
                {/* Product */}
                <div className="relative">
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                        Product
                    </label>

                    {!selectedProduct ? (
                        <>
                            <div className="relative">
                                <Search
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
                                />

                                <input
                                    type="text"
                                    value={productSearch}
                                    onChange={(event) => {
                                        setProductSearch(event.target.value);
                                        setIsProductOpen(true);
                                    }}
                                    onFocus={() => setIsProductOpen(true)}
                                    placeholder="Search product name or SKU..."
                                    className="w-full rounded-lg border border-[#292929] bg-[#111113] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                                />
                            </div>

                            {isProductOpen && (
                                <div className="absolute left-0 right-0 z-40 mt-2 max-h-64 overflow-y-auto rounded-xl border border-[#292929] bg-[#111113] shadow-2xl">
                                    {filteredProducts.length > 0 ? (
                                        filteredProducts.map((product) => (
                                            <button
                                                key={product.product_id}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedProduct(product);
                                                    setProductSearch("");
                                                    setIsProductOpen(false);
                                                }}
                                                className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-white/5"
                                            >
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-medium text-white">
                                                        {product.product_name}
                                                    </p>

                                                    <p className="mt-1 text-[11px] text-slate-600">
                                                        {product.sku}
                                                    </p>
                                                </div>

                                                <div className="ml-4 shrink-0 text-right">
                                                    <p className="text-[10px] text-slate-600">
                                                        Stock
                                                    </p>

                                                    <p className="text-xs font-medium text-slate-400">
                                                        {product.on_hand}
                                                    </p>
                                                </div>
                                            </button>
                                        ))
                                    ) : (
                                        <div className="px-4 py-6 text-center">
                                            <p className="text-xs text-slate-500">
                                                No products found.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="flex items-center justify-between rounded-lg border border-[#5b4618] bg-[#5b4618]/10 px-4 py-3">
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-white">
                                    {selectedProduct.product_name}
                                </p>

                                <p className="mt-1 text-[11px] text-slate-500">
                                    {selectedProduct.sku}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedProduct(null);
                                    setProductSearch("");
                                }}
                                className="ml-3 shrink-0 rounded-lg p-1.5 text-slate-500 transition hover:bg-white/5 hover:text-white"
                                aria-label="Clear product"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Current Stock */}
                {selectedProduct && (
                    <div className="rounded-lg border border-[#292929] bg-[#111113] px-4 py-3">
                        <p className="text-[11px] text-slate-500">
                            Current Stock
                        </p>

                        <p className="mt-1 text-lg font-semibold text-white">
                            {selectedProduct.on_hand}
                        </p>
                    </div>
                )}

                {/* Type */}
                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                        Movement Type
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                        <label
                            className={`cursor-pointer rounded-lg border px-4 py-3 transition ${form.type === "increase"
                                ? "border-[#5b4618] bg-[#5b4618]/20"
                                : "border-[#292929] bg-[#111113]"
                                }`}
                        >
                            <input
                                type="radio"
                                name="type"
                                value="increase"
                                checked={form.type === "increase"}
                                onChange={handleChange}
                                className="sr-only"
                            />

                            <p
                                className={`text-sm font-medium ${form.type === "increase"
                                    ? "text-[#d9a928]"
                                    : "text-slate-400"
                                    }`}
                            >
                                Increase
                            </p>

                            <p className="mt-1 text-[11px] text-slate-600">
                                Add stock to inventory
                            </p>
                        </label>

                        <label
                            className={`cursor-pointer rounded-lg border px-4 py-3 transition ${form.type === "decrease"
                                ? "border-red-500/40 bg-red-500/5"
                                : "border-[#292929] bg-[#111113]"
                                }`}
                        >
                            <input
                                type="radio"
                                name="type"
                                value="decrease"
                                checked={form.type === "decrease"}
                                onChange={handleChange}
                                className="sr-only"
                            />

                            <p
                                className={`text-sm font-medium ${form.type === "decrease"
                                    ? "text-red-400"
                                    : "text-slate-400"
                                    }`}
                            >
                                Decrease
                            </p>

                            <p className="mt-1 text-[11px] text-slate-600">
                                Remove stock from inventory
                            </p>
                        </label>
                    </div>
                </div>

                {/* Quantity */}
                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                        Quantity
                    </label>

                    <input
                        type="number"
                        name="quantity"
                        min="1"
                        value={form.quantity}
                        onChange={handleChange}
                        required
                        placeholder="Enter quantity"
                        className="w-full rounded-lg border border-[#292929] bg-[#111113] px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                    />
                </div>

                {/* Reason */}
                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                        Reason
                    </label>

                    <textarea
                        name="reason"
                        value={form.reason}
                        onChange={handleChange}
                        required
                        rows={3}
                        placeholder="e.g. New stock received"
                        className="w-full resize-none rounded-lg border border-[#292929] bg-[#111113] px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#5b4618]"
                    />
                </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 border-t border-[#292929] px-6 py-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-[#292929] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={!selectedProduct || !form.quantity || !form.reason.trim()}
                    className="rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e3b53b] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Adjust Stock
                </button>
            </div>
        </form>
    );
}