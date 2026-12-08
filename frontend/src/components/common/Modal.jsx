import { X } from "lucide-react";

export default function Modal({
    open,
    onClose,
    title,
    description,
    children,
    maxWidth = "max-w-2xl",
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-3 sm:p-4">
            <div
                className={`flex max-h-[calc(100dvh-1.5rem)] w-full ${maxWidth} flex-col overflow-hidden rounded-2xl border border-[#292929] bg-[#0d0d0e] shadow-2xl sm:max-h-[calc(100dvh-2rem)]`}
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#292929] px-4 py-4 sm:px-6">
                    <div className="min-w-0">
                        <h2 className="text-lg font-semibold text-white">
                            {title}
                        </h2>

                        {description && (
                            <p className="mt-1 text-xs text-slate-500">
                                {description}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="min-h-0 flex-1 overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    );
}
