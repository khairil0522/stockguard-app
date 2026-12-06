import { useMemo } from "react";
import { formatDateID } from "../../utils/formatters";

const AuditTrailDetail = ({ log, onClose }) => {
    if (!log) return null;

    const metadata = useMemo(() => {
        return Object.entries(log.event_metadata ?? {});
    }, [log]);

    const formatLabel = (key) => {
        const labels = {
            previous_on_hand: "Previous Stock",
            new_on_hand: "New Stock",
            reserved_qty: "Reserved Quantity",
            movement_type: "Movement Type",
            quantity: "Quantity",
            reason: "Reason",
        };

        return (
            labels[key] ??
            key
                .replace(/_/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase())
        );
    };

    const formatValue = (value) => {
        if (value === null || value === undefined || value === "") {
            return "-";
        }

        if (typeof value === "boolean") {
            return value ? "Yes" : "No";
        }

        return String(value);
    };

    return (
        <div className="space-y-6 p-6">

            {/* Event Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-lg font-semibold text-white">
                        {log.action}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        Audit event details
                    </p>
                </div>

                <span
                    className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${log.event_type === "FRAUD"
                            ? "bg-red-500/10 text-red-400"
                            : log.event_type === "SECURITY"
                                ? "bg-yellow-500/10 text-yellow-400"
                                : "bg-emerald-500/10 text-emerald-400"
                        }`}
                >
                    {log.event_type}
                </span>
            </div>

            {/* Description */}
            {log.description && (
                <section>
                    <h3 className="mb-3 text-sm font-semibold text-white">
                        Description
                    </h3>

                    <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                        <p className="text-sm leading-relaxed text-slate-300">
                            {log.description}
                        </p>
                    </div>
                </section>
            )}

            {/* Event Information */}
            <section>
                <h3 className="mb-3 text-sm font-semibold text-white">
                    Event Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                        <p className="text-xs text-slate-500">Severity</p>
                        <p className="mt-1 text-sm text-white">
                            {log.severity ?? "-"}
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                        <p className="text-xs text-slate-500">Actor</p>
                        <p className="mt-1 text-sm text-white">
                            {log.actor_type ?? "-"}
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                        <p className="text-xs text-slate-500">Entity</p>
                        <p className="mt-1 text-sm text-white">
                            {log.entity_type ?? "-"}
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                        <p className="text-xs text-slate-500">Created At</p>
                        <p className="mt-1 text-sm text-white">
                            {formatDateID(log.created_at)}
                        </p>
                    </div>
                </div>
            </section>

            {/* Entity Information */}
            <section>
                <h3 className="mb-3 text-sm font-semibold text-white">
                    Entity Information
                </h3>

                <div className="rounded-xl border border-[#292929] bg-[#111113]">
                    <div className="border-b border-[#292929] px-4 py-3">
                        <p className="text-xs text-slate-500">
                            User ID
                        </p>
                        <p className="mt-1 break-all font-mono text-xs text-slate-300">
                            {log.user_id ?? "-"}
                        </p>
                    </div>

                    <div className="px-4 py-3">
                        <p className="text-xs text-slate-500">
                            Entity ID
                        </p>
                        <p className="mt-1 break-all font-mono text-xs text-slate-300">
                            {log.entity_id ?? "-"}
                        </p>
                    </div>
                </div>
            </section>

            {/* Event Metadata */}
            {metadata.length > 0 && (
                <section>
                    <h3 className="mb-3 text-sm font-semibold text-white">
                        Event Metadata
                    </h3>

                    <div className="rounded-xl border border-[#292929] bg-[#111113]">
                        <div className="grid grid-cols-1 divide-y divide-[#292929] sm:grid-cols-2 sm:divide-y-0">
                            {metadata.map(([key, value]) => (
                                <div
                                    key={key}
                                    className="border-b border-[#292929] px-4 py-3 last:border-b-0 sm:[&:nth-child(odd)]:border-r"
                                >
                                    <p className="text-xs text-slate-500">
                                        {formatLabel(key)}
                                    </p>

                                    <p className="mt-1 break-words text-sm text-white">
                                        {formatValue(value)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Audit Log ID */}
            <section>
                <h3 className="mb-3 text-sm font-semibold text-white">
                    Audit Log ID
                </h3>

                <div className="rounded-xl border border-[#292929] bg-[#111113] p-4">
                    <p className="break-all font-mono text-xs text-slate-400">
                        {log.id}
                    </p>
                </div>
            </section>

            {/* Footer */}
            <div className="flex justify-end pt-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-[#292929] px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default AuditTrailDetail;