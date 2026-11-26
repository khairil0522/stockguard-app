import ActionButton from "../common/ActionButton";

const InventoryTable = ({ inventory = [], onView }) => {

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
                                On Hand
                            </th>

                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Available
                            </th>

                            <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {inventory.length > 0 ? (
                            inventory.map((inv) => (
                                <tr
                                    key={inv.id}
                                    className="border-b border-[#292929]"
                                >
                                    <td className="px-5 py-4">
                                        <p className="font-medium text-white">
                                            {inv.name}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-400">
                                        {inv.on_hand}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-white">
                                        {inv.available}
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <ActionButton
                                                type="view"
                                                label="View"
                                                onClick={() => onView?.(inv)}
                                            />

                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="px-5 py-12 text-center"
                                >
                                    <p className="text-sm font-medium text-slate-300">
                                        Inventory has no products
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Try adding a new product and adjust stock.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-[#292929] md:hidden">
                {inventory.length > 0 ? (
                    inventory.map((inv) => (
                        <div key={inv.id} className="p-4">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-medium text-white">
                                        {inv.name}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3">
                                <div>
                                    <p className="text-xs text-slate-500">
                                        On Hand
                                    </p>

                                    <p className="mt-1 text-sm text-slate-300">
                                        {inv.on_hand}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Availability
                                    </p>

                                    <p className="mt-1 text-sm text-white">
                                        {inv.available}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex gap-2">
                                <ActionButton
                                    type="view"
                                    label="View"
                                    onClick={() => onView?.(inv)}
                                />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="px-4 py-12 text-center">
                        <p className="text-sm font-medium text-slate-300">
                            Inventory has no products
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            Try adding a new product and adjust stock.
                        </p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default InventoryTable;