import ActionButton from "../common/ActionButton";
import { formatDateID } from "../../utils/formatters";

const AuditTrailTable = ({
    logs = [],
    onView,
    canViewDetail = false,
}) => {
    const getEventTypeClass = (type) => {
        switch (type) {
            case "SECURITY":
                return "border-amber-500/30 bg-amber-500/10 text-amber-400";

            case "FRAUD":
                return "border-red-500/30 bg-red-500/10 text-red-400";

            case "ACTIVITY":
                return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";

            default:
                return "border-slate-500/30 bg-slate-500/10 text-slate-400";
        }
    };

    const getActorLabel = (log) => {
        if (log.actor_type === "SYSTEM") {
            return "SYSTEM";
        }

        return "User";
    };

    return (
        <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
            {/* Desktop */}
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[950px]">
                    <thead>
                        <tr className="border-b border-[#292929] bg-[#1b1c1e]">
                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Action
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Actor
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Event Type
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Entity
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Date
                            </th>
                            
                            <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {logs.length > 0 ? (
                            logs.map((log) => (
                                <tr
                                    key={log.id}
                                    className={`border-b transition ${log.event_type === "FRAUD"
                                        ? "border-red-500/30 bg-red-500/[0.05] hover:bg-red-500/[0.08]"
                                        : "border-[#292929] hover:bg-white/[0.02]"
                                        }`}
                                >
                                    {/* Action */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm font-semibold text-white">
                                            {log.action}
                                        </p>
                                    </td>

                                    {/* Actor */}
                                    <td className="px-5 py-4">
                                        <div>
                                            <p className="text-sm font-medium text-slate-300">
                                                {getActorLabel(log)}
                                            </p>

                                            <p className="mt-1 text-[11px] text-slate-600">
                                                {log.actor_type}
                                            </p>
                                        </div>
                                    </td>

                                    {/* Event Type */}
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${getEventTypeClass(
                                                log.event_type
                                            )}`}
                                        >
                                            {log.event_type}
                                        </span>
                                    </td>

                                    {/* Entity */}
                                    <td className="px-5 py-4">
                                        <div>
                                            <p className="text-sm font-medium text-slate-300">
                                                {log.entity_type}
                                            </p>

                                            <p className="mt-1 max-w-[220px] truncate text-[11px] text-slate-600">
                                                {log.entity_id || "—"}
                                            </p>
                                        </div>
                                    </td>

                                    {/* Date */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm text-slate-400">
                                            {formatDateID(log.created_at)}
                                        </p>
                                    </td>

                                    {/* Action */}
                                    <td className="px-5 py-4">
                                        <div className="flex justify-end">
                                            {canViewDetail && (
                                                <ActionButton
                                                    type="view"
                                                    label="View Detail"
                                                    onClick={() => onView(log)}
                                                />
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-5 py-12 text-center"
                                >
                                    <p className="text-sm font-medium text-slate-300">
                                        No audit log found
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        System activities will appear here.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-[#292929] md:hidden">
                {logs.length > 0 ? (
                    logs.map((log) => (
                        <div
                            key={log.id}
                            className="p-4"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="min-w-0">
                                    <p
                                        className={`text-sm font-semibold ${log.event_type === "FRAUD"
                                            ? "text-red-400"
                                            : "text-white"
                                            }`}
                                    >
                                        {log.action}
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        {getActorLabel(log)}
                                    </p>
                                </div>

                                <span
                                    className={`shrink-0 inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${getEventTypeClass(
                                        log.event_type
                                    )}`}
                                >
                                    {log.event_type}
                                </span>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500">
                                        Entity
                                    </p>

                                    <p className="mt-1 text-sm text-slate-300">
                                        {log.entity_type}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Date
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        {formatDateID(log.created_at)}
                                    </p>
                                </div>

                                <div className="col-span-2">
                                    <p className="text-xs text-slate-500">
                                        Entity ID
                                    </p>

                                    <p className="mt-1 truncate text-xs text-slate-600">
                                        {log.entity_id || "—"}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex justify-end">
                                {canViewDetail && (
                                    <ActionButton
                                        type="view"
                                        label="View Detail"
                                        onClick={() => onView(log)}
                                    />
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="px-4 py-12 text-center">
                        <p className="text-sm font-medium text-slate-300">
                            No audit log found
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            System activities will appear here.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuditTrailTable;