import { ChevronDown, Search, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const BookingItemRow = ({
    item,
    products = [],
    onChange,
    onRemove,
}) => {
    const [search, setSearch] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    const selectedProduct = products.find(
        (product) => product.id === item.product_id
    );

    const filteredProducts = products.filter((product) => {
        const keyword = search.toLowerCase().trim();

        return (
            product.name.toLowerCase().includes(keyword) ||
            product.sku?.toLowerCase().includes(keyword)
        );
    });

    const subtotal =
        (selectedProduct?.price ?? item.unit_price ?? 0) *
        Number(item.quantity || 0);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSelectProduct = (product) => {
        onChange(item.id, {
            product_id: product.id,
            quantity: item.quantity || 1,
            unit_price: product.price,
            image: product.image,
        });

        setSearch(product.name);
        setIsOpen(false);
    };

    const handleQuantityChange = (value) => {
        const quantity = Math.max(1, Number(value) || 1);

        onChange(item.id, {
            quantity,
        });
    };

    return (
        <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_120px_minmax(0,1fr)_minmax(0,1fr)_44px] lg:items-end">

                {/* Product */}
                <div ref={wrapperRef} className="relative">
                    <label className="mb-2 block text-xs font-medium text-slate-400">
                        Product
                    </label>

                    <div className="relative">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setIsOpen(true);
                            }}
                            onFocus={() => setIsOpen(true)}
                            placeholder="Search product..."
                            className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] py-2.5 pl-9 pr-9 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
                        />

                        <ChevronDown
                            size={16}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                        />
                    </div>

                    {/* Autocomplete */}
                    {isOpen && (
                        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 overflow-y-auto rounded-xl border border-[#292929] bg-[#0d0d0e] shadow-2xl">
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => (
                                    <button
                                        key={product.id}
                                        type="button"
                                        onClick={() =>
                                            handleSelectProduct(product)
                                        }
                                        className="flex w-full items-center gap-3 border-b border-[#292929] px-3 py-3 text-left transition last:border-b-0 hover:bg-white/5"
                                    >
                                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#292929] bg-[#18181a]">
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-xs text-slate-600">
                                                    N/A
                                                </div>
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-white">
                                                {product.name}
                                            </p>

                                            <p className="mt-0.5 text-xs text-slate-500">
                                                SKU: {product.sku}
                                            </p>

                                            <p className="mt-1 text-xs font-semibold text-[#d9a928]">
                                                Rp{" "}
                                                {product.price.toLocaleString(
                                                    "id-ID"
                                                )}
                                            </p>
                                        </div>
                                    </button>
                                ))
                            ) : (
                                <div className="px-4 py-6 text-center">
                                    <p className="text-sm text-slate-400">
                                        Product not found
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Quantity */}
                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-400">
                        Quantity
                    </label>

                    <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(event) =>
                            handleQuantityChange(event.target.value)
                        }
                        className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#d9a928]"
                    />
                </div>

                {/* Unit Price */}
                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-400">
                        Unit Price
                    </label>

                    <div className="rounded-lg border border-[#292929] bg-[#18181a] px-3 py-2.5 text-sm text-slate-300">
                        {selectedProduct
                            ? `Rp ${selectedProduct.price.toLocaleString(
                                  "id-ID"
                              )}`
                            : "-"}
                    </div>
                </div>

                {/* Subtotal */}
                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-400">
                        Subtotal
                    </label>

                    <div className="rounded-lg border border-[#292929] bg-[#18181a] px-3 py-2.5 text-sm font-semibold text-[#d9a928]">
                        {selectedProduct
                            ? `Rp ${subtotal.toLocaleString("id-ID")}`
                            : "-"}
                    </div>
                </div>

                {/* Remove */}
                <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#292929] bg-[#111113] text-slate-500 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                    title="Remove item"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            {/* Selected product preview */}
            {selectedProduct && (
                <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#292929] bg-[#0d0d0e] p-3">
                    <div className="h-10 w-10 overflow-hidden rounded-lg border border-[#292929]">
                        {selectedProduct.image ? (
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-xs text-slate-600">
                                N/A
                            </div>
                        )}
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">
                            Selected Product
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                            {selectedProduct.name}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingItemRow;