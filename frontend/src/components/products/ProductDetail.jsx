import { formatCurrency, formatNumber } from "../../utils/formatters";
import noImage from "../../assets/no-image.png"

const DetailField = ({ label, value }) => {
    return (
        <div>
            <p className="text-[11px] font-medium text-slate-500">
                {label}
            </p>

            <p className="mt-1 text-sm text-slate-200">
                {value || "-"}
            </p>
        </div>
    );
};

export default function ProductDetail({ product, onClose }) {
    if (!product) return null;

    return (
        <div>
            <div className="space-y-6 p-6">

                {/* Product Overview */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    
                    {/* Product Image */}
                    <div className="flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#292929] bg-[#111113]">
                        {product.image_url ? (
                            <img
                                src={product.image_url ?? noImage}
                                alt={product.name}
                                className="h-full w-full object-contain p-3"
                            />
                        ) : (
                            <div className="flex flex-col items-center justify-center text-center">
                                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#5b4618]/20">
                                    <span className="text-lg text-[#d9a928]">
                                        SG
                                    </span>
                                </div>

                                <p className="text-[10px] text-slate-600">
                                    No image
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Product Identity */}
                    <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <h3 className="text-xl font-semibold text-white">
                                    {product.name}
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    {product.sku}
                                </p>
                            </div>

                            <span
                                className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-medium ${
                                    product.is_active
                                        ? "bg-emerald-500/10 text-emerald-400"
                                        : "bg-red-500/10 text-red-400"
                                }`}
                            >
                                <span
                                    className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                                        product.is_active
                                            ? "bg-emerald-400"
                                            : "bg-red-400"
                                    }`}
                                />

                                {product.is_active
                                    ? "Active"
                                    : "Inactive"}
                            </span>
                        </div>

                        <div className="mt-5">
                            <p className="text-[11px] font-medium text-slate-500">
                                Unit Price
                            </p>

                            <p className="mt-1 text-xl font-semibold text-[#d9a928]">
                                {formatCurrency(product.unit_price)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div>
                    <p className="text-xs font-medium text-slate-500">
                        Description
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {product.description || "-"}
                    </p>
                </div>

                {/* Inventory */}
                <div>
                    <p className="mb-3 text-xs font-medium text-slate-500">
                        Inventory
                    </p>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                        <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                            <p className="text-[11px] text-slate-600">
                                On Hand
                            </p>

                            <p className="mt-2 text-2xl font-semibold text-white">
                                {product.inventory?.on_hand ?? 0}
                            </p>
                        </div>

                        <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                            <p className="text-[11px] text-slate-600">
                                Reserved
                            </p>

                            <p className="mt-2 text-2xl font-semibold text-white">
                                {product.inventory?.reserved_qty ?? 0}
                            </p>
                        </div>

                        <div className="rounded-xl border border-[#5b4618] bg-[#5b4618]/10 p-4">
                            <p className="text-[11px] text-slate-500">
                                Available
                            </p>

                            <p className="mt-2 text-2xl font-semibold text-[#d9a928]">
                                {product.inventory?.available_qty ?? 0}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Product Information */}
                <div>
                    <p className="mb-3 text-xs font-medium text-slate-500">
                        Product Information
                    </p>

                    <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#292929] bg-[#111113] p-4 sm:grid-cols-2">

                        <DetailField
                            label="SKU"
                            value={product.sku}
                        />

                        <DetailField
                            label="Unit Price"
                            value={formatCurrency(product.unit_price)}
                        />

                        <DetailField
                            label="Minimum Stock Required"
                            value={formatNumber(product.min_stock)}
                        />

                        <DetailField
                            label="Product ID"
                            value={product.id}
                        />

                    </div>
                </div>

            </div>

            {/* Footer */}
            <div className="flex justify-end border-t border-[#292929] px-6 py-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#5b4618] hover:text-white"
                >
                    Close
                </button>
            </div>
        </div>
    );
}