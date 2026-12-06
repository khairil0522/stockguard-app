import { formatMovementDate } from "../../utils/formatters";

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

const MovementItem = ({ movement }) => {
    const isIncrease = movement.movement_type === "INCREASE";

    return (
        <div className="flex items-center gap-4 border-b border-[#292929] py-3 last:border-b-0">
            <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    isIncrease
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
                }`}
            >
                <span className="text-sm font-semibold">
                    {isIncrease ? "↑" : "↓"}
                </span>
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                    <p
                        className={`text-sm font-medium ${
                            isIncrease
                                ? "text-emerald-400"
                                : "text-red-400"
                        }`}
                    >
                        {isIncrease ? "Increase" : "Decrease"}
                    </p>

                    <span className="text-sm font-semibold text-white">
                        {isIncrease ? "+" : "-"}
                        {movement.quantity}
                    </span>
                </div>

                <p className="mt-1 text-xs text-slate-500">
                    {movement.reason || "-"}
                </p>
            </div>

            <p className="shrink-0 text-[11px] text-slate-600">
                {movement.created_at || "-"}
            </p>
        </div>
    );
};

export default function InventoryDetail({ inventory, onClose }) {
    if (!inventory) return null;

    const availableQty = inventory.available_qty ?? 0;
    const isAvailable = availableQty > 0;

    return (
        <div>
            <div className="space-y-6 p-6">

                {/* Product Overview */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

                    {/* Product Image */}
                    <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#292929] bg-[#111113]">
                        {inventory.image_url ? (
                            <img
                                src={inventory.image_url}
                                alt={inventory.product_name}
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
                                    {inventory.product_name || "-"}
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    {inventory.sku || "-"}
                                </p>
                            </div>

                            <span
                                className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-medium ${
                                    isAvailable
                                        ? "bg-emerald-500/10 text-emerald-400"
                                        : "bg-red-500/10 text-red-400"
                                }`}
                            >
                                <span
                                    className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                                        isAvailable
                                            ? "bg-emerald-400"
                                            : "bg-red-400"
                                    }`}
                                />

                                {isAvailable
                                    ? "Available"
                                    : "Empty Stock"}
                            </span>
                        </div>

                        <div className="mt-4">
                            <p className="text-[11px] font-medium text-slate-500">
                                Current Available Stock
                            </p>

                            <p className="mt-1 text-2xl font-semibold text-[#d9a928]">
                                {availableQty}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Current Stock */}
                <div>
                    <p className="mb-3 text-xs font-medium text-slate-500">
                        Current Stock
                    </p>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                        <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                            <p className="text-[11px] text-slate-600">
                                On Hand
                            </p>

                            <p className="mt-2 text-2xl font-semibold text-white">
                                {inventory.on_hand ?? 0}
                            </p>
                        </div>

                        <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                            <p className="text-[11px] text-slate-600">
                                Reserved
                            </p>

                            <p className="mt-2 text-2xl font-semibold text-white">
                                {inventory.reserved_qty ?? 0}
                            </p>
                        </div>

                        <div className="rounded-xl border border-[#5b4618] bg-[#5b4618]/10 p-4">
                            <p className="text-[11px] text-slate-500">
                                Available
                            </p>

                            <p className="mt-2 text-2xl font-semibold text-[#d9a928]">
                                {availableQty}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Stock Information */}
                <div>
                    <p className="mb-3 text-xs font-medium text-slate-500">
                        Stock Information
                    </p>

                    <div className="grid grid-cols-1 gap-5 rounded-xl border border-[#292929] bg-[#111113] p-4 sm:grid-cols-2">

                        <DetailField
                            label="Product"
                            value={inventory.product_name}
                        />

                        <DetailField
                            label="SKU"
                            value={inventory.sku}
                        />

                        <DetailField
                            label="Inventory ID"
                            value={inventory.product_id}
                        />

                        <DetailField
                            label="Last Updated"
                            value={formatMovementDate(inventory.updated_at)}
                        />

                    </div>
                </div>

                {/* Recent Stock Movement */}
                <div>
                    <p className="mb-3 text-xs font-medium text-slate-500">
                        Recent Stock Movement
                    </p>

                    <div className="rounded-xl border border-[#292929] bg-[#111113] px-4">
                        {inventory.recent_stock_movements?.length > 0 ? (
                            inventory.recent_stock_movements.map((movement) => (
                                <MovementItem
                                    key={`${formatMovementDate(movement.created_at)}-${movement.movement_type}-${movement.quantity}`}
                                    movement={movement}
                                />
                            ))
                        ) : (
                            <div className="py-8 text-center">
                                <p className="text-sm text-slate-600">
                                    No recent stock movement.
                                </p>
                            </div>
                        )}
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