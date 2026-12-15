
import { RefreshCw } from "lucide-react";

export default function DashboardHeader({ refreshing, onRefresh }) {
    return (
        <header className="mb-6 flex flex-col justify-between gap-5 sm:mb-7 sm:flex-row sm:items-end">
            <div>
                <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d8ad4d]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d8ad4d]" />
                    Dashboard
                </div>

                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Inventory Overview
                </h1>

                <p className="mt-1.5 text-sm text-zinc-400">
                    Monitor stock, movements, and reservations in real-time.
                </p>
            </div>

            <div className="flex w-full items-center gap-2 self-start sm:w-auto sm:self-auto">
                <button
                    type="button"
                    title="Refresh"
                    onClick={onRefresh}
                    disabled={refreshing}
                    aria-label="Refresh dashboard"
                    aria-busy={refreshing}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[#111214] text-zinc-400 transition-colors hover:border-[#806522] hover:text-[#e0b44e] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <RefreshCw
                        size={15}
                        className={refreshing ? "animate-spin" : ""}
                    />
                </button>
            </div>
        </header>
    );
}