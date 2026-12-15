
import Panel from "../shared/Panel";
import { formatNumber } from "../../../utils/formatters";

const performancePeriods = ["daily", "weekly", "monthly", "yearly"];

const formatPeriod = (period) => {
    const labels = {
        daily: "Daily",
        weekly: "Weekly",
        monthly: "Monthly",
        yearly: "Yearly",
    };

    return labels[period] ?? period;
};

export default function ProductPerformance({
    performanceData,
    performancePeriod,
    onPeriodChange,
}) {
    const chart = performanceData?.chart ?? [];

    const maxUnits = Math.max(
        ...chart.map((item) => item.total_units ?? 0),
        1
    );

    const growth = performanceData?.growth ?? 0;

    const growthLabel = `${growth > 0 ? "+" : ""}${growth}%`;

    return (
        <Panel>
            <div className="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:pt-6">
                <div>
                    <h2 className="text-sm font-semibold tracking-tight text-white sm:text-base">
                        Product Performance
                    </h2>
                    <p className="mt-1 text-xs text-zinc-500">
                        Top product activity by period
                    </p>
                </div>

                <div className="flex max-w-full flex-wrap rounded-lg border border-white/[0.08] bg-[#0d0e0f] p-0.5">
                    {performancePeriods.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => onPeriodChange(item)}
                            className={`rounded-md px-2 py-1.5 text-[10px] transition sm:px-2.5 ${
                                performancePeriod === item
                                    ? "bg-[#d8ad4d]/15 text-[#e8bf5b]"
                                    : "text-zinc-500 hover:text-zinc-200"
                            }`}
                        >
                            {formatPeriod(item)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-5 px-5 pb-5 pt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-6 sm:pb-6">
                <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        {formatPeriod(performancePeriod)} performance
                    </p>

                    <p className="mt-1 text-2xl font-semibold text-white">
                        {formatNumber(performanceData?.total_units ?? 0)}
                        <span className={`ml-2 text-xs font-medium ${
                            growth > 0
                                ? "text-emerald-400"
                                : growth < 0
                                    ? "text-red-400"
                                    : "text-zinc-400"
                        }`}>
                            {growthLabel}
                        </span>
                    </p>

                    <p className="mt-3 text-[10px] text-zinc-500">
                        Top product
                        <span className="ml-1 font-medium text-zinc-300">
                            {performanceData?.top_product?.product_name ?? "-"}
                        </span>
                    </p>
                </div>

                <div className="flex h-24 w-full min-w-0 items-end gap-1.5 overflow-x-auto sm:max-w-[55%] sm:justify-end sm:gap-2">
                    {chart.length > 0 ? (
                        chart.map((point, index) => (
                            <div
                                key={`${performancePeriod}-${point.period ?? index}`}
                                title={`${formatNumber(point.total_units)} units`}
                                className={`max-w-4 min-w-[5px] flex-1 rounded-t-sm transition ${
                                    index === chart.length - 1
                                        ? "bg-[#e0b44e]"
                                        : "bg-[#8c6b28]/70"
                                }`}
                                style={{
                                    height: `${((point.total_units ?? 0) / maxUnits) * 100}%`,
                                }}
                            />
                        ))
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
                            No performance data available
                        </div>
                    )}
                </div>
            </div>
        </Panel>
    );
}
