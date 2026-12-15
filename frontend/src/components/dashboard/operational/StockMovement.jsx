import { ArrowDown, ArrowUp } from "lucide-react";
import Panel from "../shared/Panel";
import PanelHeading from "../shared/PanelHeading";
import { formatPeriod } from "../../../utils/formatters";

export default function StockMovement({
    movementData = [],
    movementPeriod = "30d",
}) {
    const totalIncrease = movementData.reduce(
        (total, item) => total + (item.increase ?? 0),
        0
    );

    const totalDecrease = movementData.reduce(
        (total, item) => total + (item.decrease ?? 0),
        0
    );

    const totalMovements = totalIncrease + totalDecrease;

    const maxMovement = Math.max(
        ...movementData.flatMap((item) => [
            item.increase ?? 0,
            item.decrease ?? 0,
        ]),
        1
    );

    const chartMax = Math.ceil((maxMovement * 1.2) / 5) * 5;

    const formatNumber = (value) =>
        Number(value).toLocaleString("en-US");

    const formatDate = (date) =>
        new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        });

    return (
        <Panel className="overflow-hidden">
            <PanelHeading
                title="Stock Movement"
                subtitle={`Incoming and outgoing stock over the last ${formatPeriod(movementPeriod)}`}
                action={
                    <div className="flex shrink-0 items-center gap-3 text-[10px] text-zinc-400 sm:gap-4 sm:text-xs">
                        <span className="flex items-center gap-1.5">
                            <i className="h-2.5 w-2.5 rounded-full bg-[#d4a638]" />
                            Increase (IN)
                        </span>
                        <span className="flex items-center gap-1.5">
                            <i className="h-2.5 w-2.5 rounded-full bg-[#797889]" />
                            Decrease (OUT)
                        </span>
                    </div>
                }
            />

            <div className="px-3 pb-4 pt-5 sm:px-6 sm:pb-5">
                <div className="relative flex h-52 gap-2 sm:h-56 sm:gap-3">
                    <div className="absolute inset-0 flex flex-col justify-between pb-7 pt-1 text-[10px] text-zinc-600">
                        {[5, 4, 3, 2, 1, 0].map((step) => {
                            const value = (chartMax / 5) * step;

                            return (
                                <div
                                    key={step}
                                    className="relative flex items-center"
                                >
                                    <span className="w-10 shrink-0 text-right sm:w-12">
                                        {formatNumber(value)}
                                    </span>
                                    <span className="ml-2 h-px flex-1 border-t border-dashed border-white/[0.07]" />
                                </div>
                            );
                        })}
                    </div>

                    <div className="relative ml-12 flex flex-1 items-end justify-between gap-1 overflow-x-auto pb-7 sm:ml-14 sm:gap-2">
                        {movementData.length > 0 ? (
                            movementData.map((point) => (
                                <div
                                    key={point.date}
                                    className="relative flex h-full min-w-0 flex-1 items-end justify-center gap-[3px] sm:gap-1"
                                >
                                    <div
                                        title={`Increase: ${formatNumber(point.increase)}`}
                                        className="w-[42%] max-w-5 rounded-t-[4px] bg-gradient-to-t from-[#a4771c] to-[#e0b64f] transition hover:brightness-125"
                                        style={{
                                            height: `${((point.increase ?? 0) / chartMax) * 100}%`,
                                        }}
                                    />

                                    <div
                                        title={`Decrease: ${formatNumber(point.decrease)}`}
                                        className="w-[42%] max-w-5 rounded-t-[4px] bg-gradient-to-t from-[#555360] to-[#888695] transition hover:brightness-125"
                                        style={{
                                            height: `${((point.decrease ?? 0) / chartMax) * 100}%`,
                                        }}
                                    />

                                    <span className="absolute -bottom-6 whitespace-nowrap text-[8px] text-zinc-500 sm:text-[9px]">
                                        {formatDate(point.date)}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
                                No stock movement data available
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.06] pt-3 text-[11px] text-zinc-500">
                    <span>
                        Total movements:{" "}
                        <b className="font-medium text-zinc-300">
                            {formatNumber(totalMovements)}
                        </b>
                    </span>

                    <span className="flex items-center gap-1">
                        <ArrowUp size={12} className="text-emerald-400" />
                        Increase:{" "}
                        <b className="font-medium text-zinc-300">
                            {formatNumber(totalIncrease)}
                        </b>
                    </span>

                    <span className="flex items-center gap-1">
                        <ArrowDown size={12} className="text-red-400" />
                        Decrease:{" "}
                        <b className="font-medium text-zinc-300">
                            {formatNumber(totalDecrease)}
                        </b>
                    </span>
                </div>
            </div>
        </Panel>
    );
}
