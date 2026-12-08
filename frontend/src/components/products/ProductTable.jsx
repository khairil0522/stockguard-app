import ActionButton from "../common/ActionButton";
import { formatCurrency } from "../../utils/formatters";

const ProductTable = ({ products = [], onView, onEdit, onDelete, onReactivate, canUpdate = False, canDelete = False }) => {
    return (
        <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[900px]">
                    <thead>
                        <tr className="border-b border-[#292929] bg-[#1b1c1e]">
                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Product
                            </th>

                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-300">
                                SKU
                            </th>

                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Unit Price
                            </th>

                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Stock
                            </th>

                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Status
                            </th>

                            <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.length > 0 ? (
                            products.map((product) => (
                                <tr
                                    key={product.id}
                                    className="border-b border-[#292929]"
                                >
                                    <td className="px-5 py-4 text-sm text-white">
                                        {product.name}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-400">
                                        {product.sku}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-400">
                                        {formatCurrency(product.unit_price, "IDR")}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-white">
                                        {product.min_stock}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${product.is_active
                                                ? "bg-emerald-500/10 text-emerald-400"
                                                : "bg-slate-500/10 text-slate-400"
                                                }`}
                                        >
                                            {product.is_active ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <ActionButton
                                                type="view"
                                                label="View"
                                                onClick={() => onView?.(product)}
                                            />

                                            {canUpdate && (
                                                <ActionButton
                                                    type="edit"
                                                    label="Edit"
                                                    onClick={() => onEdit?.(product)}
                                                />
                                            )}

                                            {canDelete && (
                                                product.is_active ? (
                                                    <ActionButton
                                                        type="delete"
                                                        label="Delete"
                                                        onClick={() => onDelete?.(product)}
                                                    />
                                                ) : (
                                                    <ActionButton
                                                        type="reactivate"
                                                        label="Reactivate"
                                                        onClick={() => onReactivate?.(product)}
                                                    />
                                                )
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-5 py-12 text-center"
                                >
                                    <p className="text-sm font-medium text-slate-300">
                                        No products found
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Try adjusting your search or add a new product.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-[#292929] md:hidden">
                {products.length > 0 ? (
                    products.map((product) => (
                        <div key={product.id} className="p-4">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-medium text-white">
                                        {product.name}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {product.sku}
                                    </p>
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${product.is_active
                                        ? "bg-emerald-500/10 text-emerald-400"
                                        : "bg-slate-500/10 text-slate-400"
                                        }`}
                                >
                                    {product.is_active ? "Active" : "Inactive"}
                                </span>
                            </div>

                            <div className="mt-4">
                                <p className="text-xs text-slate-500">
                                    Minimum Stock
                                </p>

                                <p className="mt-1 text-sm text-white">
                                    {product.min_stock}
                                </p>
                            </div>

                            <div className="mt-4 flex gap-2">
                                <ActionButton
                                    type="view"
                                    label="View"
                                    onClick={() => onView?.(product)}
                                />

                                {canUpdate && (
                                    <ActionButton
                                        type="edit"
                                        label="Edit"
                                        onClick={() => onEdit?.(product)}
                                    />
                                )}

                                {canDelete && (
                                    product.is_active ? (
                                        <ActionButton
                                            type="delete"
                                            label="Delete"
                                            onClick={() => onDelete?.(product)}
                                        />
                                    ) : (
                                        <ActionButton
                                            type="reactivate"
                                            label="Reactivate"
                                            onClick={() => onReactivate?.(product)}
                                        />
                                    )
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="px-4 py-12 text-center">
                        <p className="text-sm font-medium text-slate-300">
                            No products found
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            Try adjusting your search or add a new product.
                        </p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default ProductTable;