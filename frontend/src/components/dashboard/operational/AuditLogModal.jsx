
import { useEffect, useState } from "react";
import {
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    LoaderCircle,
    X,
} from "lucide-react";

import { getAuditLogs } from "../../../services/dashboardService";
import { formatDateID } from "../../../utils/formatters";

export default function AuditLogModal({ isOpen, onClose }) {
    const [logs, setLogs] = useState([]);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        total: 0,
        total_pages: 0,
        limit: 10,
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        if (!isOpen) return;

        let isActive = true;

        const fetchAuditLogs = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await getAuditLogs(page, 10);

                if (!isActive) return;

                setLogs(response.logs ?? []);
                setPagination({
                    total: response.total ?? 0,
                    total_pages: response.total_pages ?? 0,
                    limit: response.limit ?? 10,
                });
            } catch (err) {
                if (!isActive) return;

                setError(
                    err.response?.data?.detail ||
                    "Failed to load audit logs. Please try again."
                );
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        };

        fetchAuditLogs();

        return () => {
            isActive = false;
        };
    }, [isOpen, page, retryKey]);

    useEffect(() => {
        if (isOpen) {
            setPage(1);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handlePrevious = () => {
        setPage((current) => Math.max(1, current - 1));
    };

    const handleNext = () => {
        setPage((current) =>
            Math.min(pagination.total_pages, current + 1)
        );
    };

    const getEventStyle = (eventType) => {
        switch (eventType) {
            case "SECURITY":
                return "bg-amber-500/15 text-amber-300";
            case "FRAUD":
                return "bg-red-500/15 text-red-300";
            case "ACTIVITY":
                return "bg-blue-500/15 text-blue-300";
            default:
                return "bg-zinc-500/15 text-zinc-300";
        }
    };

    const currentPage =
        pagination.total_pages > 0 ? page : 0;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-0 backdrop-blur-sm sm:p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="audit-log-title"
                className="flex h-[100dvh] w-full flex-col overflow-hidden border border-white/10 bg-[#15171c] shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl md:max-w-6xl"
                onClick={(event) => event.stopPropagation()}
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-4 sm:px-6">
                    <div>
                        <h2
                            id="audit-log-title"
                            className="text-lg font-semibold text-white"
                        >
                            Recent Activities
                        </h2>
                        <p className="mt-1 text-xs text-zinc-400">
                            Complete history of activities across your workspace
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                        aria-label="Close audit log"
                    >
                        <X size={20} />
                    </button>
                </div>


                {/* Content */}
                <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-6 sm:py-5">
                    {isLoading ? (
                        <div className="flex min-h-[250px] items-center justify-center gap-3 text-sm text-zinc-400">
                            <LoaderCircle size={20} className="animate-spin" />
                            Loading audit logs...
                        </div>
                    ) : error ? (
                        <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 text-center">
                            <AlertCircle size={28} className="text-red-400" />

                            <p className="text-sm text-red-300">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={() => setRetryKey((key) => key + 1)}
                                className="rounded-lg bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/15"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : logs.length === 0 ? (
                        <div className="flex min-h-[250px] items-center justify-center text-sm text-zinc-400">
                            No audit logs found.
                        </div>
                    ) : (
                        <>
                            {/* Mobile Card Layout */}
                            <div className="space-y-3 md:hidden">
                                {logs.map((log) => (
                                    <div
                                        key={log.id}
                                        className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="text-xs text-zinc-400">
                                                    {formatDateID(log.created_at)}
                                                </p>

                                                <p className="mt-1 break-words text-sm font-medium text-zinc-200">
                                                    {log.actor || log.actor_type}
                                                </p>
                                            </div>

                                            <span
                                                className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold ${getEventStyle(log.event_type)}`}
                                            >
                                                {log.event_type}
                                            </span>
                                        </div>

                                        <div className="mt-3 border-t border-white/[0.07] pt-3">
                                            <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-500">
                                                Action
                                            </p>

                                            <p className="mt-1 break-words text-xs font-semibold text-zinc-200">
                                                {log.action}
                                            </p>

                                            <div className="mt-3">
                                                <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-500">
                                                    Entity
                                                </p>

                                                <p className="mt-1 text-xs text-zinc-300">
                                                    {log.entity_type || "-"}
                                                </p>
                                            </div>

                                            <div className="mt-3">
                                                <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-500">
                                                    Description
                                                </p>

                                                <p className="mt-1 break-words text-xs leading-relaxed text-zinc-400">
                                                    {log.description || "-"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Tablet & Desktop Table Layout */}
                            <div className="hidden md:block">
                                <table className="w-full table-fixed text-left text-xs">
                                    <thead>
                                        <tr className="bg-white/[0.045] text-zinc-400">
                                            <th className="w-[18%] rounded-l-lg px-3 py-3 font-medium">
                                                Time
                                            </th>
                                            <th className="w-[17%] px-3 py-3 font-medium">
                                                Actor
                                            </th>
                                            <th className="w-[10%] px-3 py-3 font-medium">
                                                Event Type
                                            </th>
                                            <th className="w-[17%] px-3 py-3 font-medium">
                                                Action
                                            </th>
                                            <th className="w-[9%] px-3 py-3 font-medium">
                                                Entity
                                            </th>
                                            <th className="w-[29%] rounded-r-lg px-3 py-3 font-medium">
                                                Description
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {logs.map((log) => (
                                            <tr
                                                key={log.id}
                                                className="border-b border-white/[0.055] last:border-0"
                                            >
                                                <td className="break-words px-3 py-4 text-zinc-400">
                                                    {formatDateID(log.created_at)}
                                                </td>

                                                <td className="break-words px-3 py-4 text-zinc-300">
                                                    {log.actor || log.actor_type}
                                                </td>

                                                <td className="px-3 py-4">
                                                    <span
                                                        className={`inline-block rounded-md px-2 py-1 text-[10px] font-semibold ${getEventStyle(log.event_type)}`}
                                                    >
                                                        {log.event_type}
                                                    </span>
                                                </td>

                                                <td className="break-words px-3 py-4 font-medium text-zinc-200">
                                                    {log.action}
                                                </td>

                                                <td className="break-words px-3 py-4 text-zinc-300">
                                                    {log.entity_type || "-"}
                                                </td>

                                                <td className="break-words px-3 py-4 leading-relaxed text-zinc-400">
                                                    {log.description || "-"}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>


                {/* Footer / Pagination */}
                <div className="flex shrink-0 flex-col gap-3 border-t border-white/[0.08] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <p className="text-xs text-zinc-400">
                        Total records:{" "}
                        <span className="font-semibold text-zinc-200">
                            {pagination.total}
                        </span>
                    </p>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <span className="text-xs text-zinc-400">
                            Page {currentPage} of {pagination.total_pages}
                        </span>

                        <div className="flex items-center justify-between gap-3 sm:justify-end">
                            <button
                                type="button"
                                onClick={handlePrevious}
                                disabled={page <= 1 || isLoading}
                                className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={14} />
                                Previous
                            </button>

                            <button
                                type="button"
                                onClick={handleNext}
                                disabled={
                                    page >= pagination.total_pages ||
                                    isLoading ||
                                    pagination.total_pages === 0
                                }
                                className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
