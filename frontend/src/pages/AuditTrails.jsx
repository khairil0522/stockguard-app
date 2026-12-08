import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import AuditTrailTable from "../components/audittrail/AuditTrailTable";
import Pagination from "../components/common/Pagination";
import Modal from "../components/common/Modal";
import { useAuth } from "../context/AuthContext";
import AuditTrailDetail from "../components/audittrail/AuditTrailDetail";
import { fetchAudit, fetchAuditDetail } from "../services/auditlogService";
import { formatDateID } from "../utils/formatters";

export default function AuditTrails() {
  const { hasRole } = useAuth();

  const [search, setSearch] = useState("");
  const [filterEventType, setFilterEventType] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);

  const [selectedLog, setSelectedLog] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const itemsPerPage = 5;

  useEffect(() => {
    const loadAuditLogs = async () => {
      try {
        setLoading(true);

        const data = await fetchAudit(
          currentPage,
          itemsPerPage,
          search,
          filterEventType === "all" ? null : filterEventType
        );

        setLogs(data.logs);
        setTotalPages(data.total_pages);
        setTotal(data.total);
      } finally {
        setLoading(false);
      }
    };

    loadAuditLogs();
  }, [currentPage, search, filterEventType]);

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (value) => {
    setFilterEventType(value);
    setCurrentPage(1);
    setIsFilterOpen(false);
  };

  const handleView = async (log) => {
    try {
      const detail = await fetchAuditDetail(log.id);

      setSelectedLog(detail);
      setIsDetailOpen(true);
    } catch (error) {
      console.error("Failed to fetch audit detail:", error);
    }
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedLog(null);
  };

  return (
    <div className="p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Audit Trail
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Monitor system activities, security events, and suspicious actions.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              handleSearchChange(event.target.value)
            }
            placeholder="Search audit logs..."
            className="w-full rounded-lg border border-[#292929] bg-[#111113] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#5b4618]"
          />
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setIsFilterOpen((current) => !current)
            }
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-[#5b4618] hover:text-[#d9a928] sm:w-auto"
          >
            <SlidersHorizontal size={17} />
            Filter
          </button>

          {isFilterOpen && (
            <div className="absolute right-0 z-20 mt-2 w-52 rounded-xl border border-[#292929] bg-[#111113] p-2 shadow-xl">
              <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                Event Type
              </p>

              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                All Events
              </button>

              <button
                type="button"
                onClick={() => handleFilterChange("ACTIVITY")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                Activity
              </button>

              <button
                type="button"
                onClick={() => handleFilterChange("SECURITY")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                Security
              </button>

              <button
                type="button"
                onClick={() => handleFilterChange("FRAUD")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/5 hover:text-white"
              >
                Fraud
              </button>
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div className="p-8 text-center text-sm text-slate-500">
          Loading audit logs...
        </div>
      ) : (
        <div className="mt-5">
          <AuditTrailTable
            logs={logs}
            onView={handleView}
            canViewDetail={hasRole("SUPERADMIN")}
          />
        </div>
      )}


      {totalPages > 1 && (
        <div className="mt-4 overflow-hidden rounded-xl border border-[#292929] bg-[#0d0d0e]">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            total={total}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {isDetailOpen && (<Modal
        open={isDetailOpen}
        onClose={handleCloseDetail}
        title="Audit Log Detail"
        description="Detailed information about this audit event."
        maxWidth="max-w-4xl"
      >
        <AuditTrailDetail
          log={selectedLog}
          onClose={handleCloseDetail}
        />
      </Modal>
      )}

    </div>
  );
}