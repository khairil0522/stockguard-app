import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
    currentPage,
    totalPages,
    total,
    onPageChange,
}) {
    if (totalPages <= 1) return null;

    const maxVisiblePages = 5;

    let startPage = Math.max(
        1,
        currentPage - Math.floor(maxVisiblePages / 2)
    );

    let endPage = startPage + maxVisiblePages - 1;

    if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(
            1,
            endPage - maxVisiblePages + 1
        );
    }

    const pages = Array.from(
        { length: endPage - startPage + 1 },
        (_, index) => startPage + index
    );

    return (
        <div className="flex w-full flex-col gap-3 border-t border-[#292929] px-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                    Total Data:{" "}
                    <span className="font-medium text-slate-300">
                        {total}
                    </span>
                </p>

                <p className="text-xs text-slate-500">
                    Page{" "}
                    <span className="font-medium text-slate-300">
                        {currentPage}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium text-slate-300">
                        {totalPages}
                    </span>
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1 sm:justify-end">
                {/* First */}
                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#292929] bg-[#111113] text-slate-400 transition hover:border-[#5b4618] hover:text-[#d9a928] disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="First page"
                >
                    <span className="text-sm">«</span>
                </button>

                {/* Previous */}
                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() =>
                        onPageChange(currentPage - 1)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#292929] bg-[#111113] text-slate-400 transition hover:border-[#5b4618] hover:text-[#d9a928] disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="Previous page"
                >
                    <ChevronLeft size={17} />
                </button>

                {/* Page numbers */}
                {pages.map((page) => (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        className={`flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-xs font-medium transition ${currentPage === page
                                ? "border-[#d9a928] bg-[#d9a928] text-black"
                                : "border-[#292929] bg-[#111113] text-slate-400 hover:border-[#5b4618] hover:text-[#d9a928]"
                            }`}
                    >
                        {page}
                    </button>
                ))}

                {/* Next */}
                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                        onPageChange(currentPage + 1)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#292929] bg-[#111113] text-slate-400 transition hover:border-[#5b4618] hover:text-[#d9a928] disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="Next page"
                >
                    <ChevronRight size={17} />
                </button>

                {/* Last */}
                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(totalPages)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#292929] bg-[#111113] text-slate-400 transition hover:border-[#5b4618] hover:text-[#d9a928] disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="Last page"
                >
                    <span className="text-sm">»</span>
                </button>
            </div>
        </div>
    );
}