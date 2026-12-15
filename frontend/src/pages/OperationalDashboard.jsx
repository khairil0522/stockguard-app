import { useCallback, useEffect, useState } from "react";
import DashboardHeader from "../components/dashboard/shared/DashboardHeader";
import InventoryStats from "../components/dashboard/operational/InventoryStats";
import StockMovement from "../components/dashboard/operational/StockMovement";
import LowStockItems from "../components/dashboard/operational/LowStockItems";
import QuickActions from "../components/dashboard/operational/QuickActions";
import RecentActivities from "../components/dashboard/operational/RecentActivites";
import ApplicationHealth from "../components/dashboard/operational/ApplicationHealth";
import ProductPerformance from "../components/dashboard/operational/ProductPerformance";

import { getDashboardStats, getStockMovement, getLowStock, getRecentActivities, getHealth, getProductPerformance } from "../services/dashboardService";

import { ShieldCheck } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function OperationalDashboard() {

    const { hasRole } = useAuth();

    const isSuperadmin = hasRole("SUPERADMIN");
    const canViewAdminFeatures = hasRole("ADMIN") || isSuperadmin;

    const [refreshing, setRefreshing] = useState(false);
    const [stats, setStats] = useState(null);
    const [movementData, setMovementData] = useState([]);
    const [movementPeriod, setMovementPeriod] = useState(null);
    const [lowStockData, setLowStockData] = useState(null);
    const [activities, setActivities] = useState([]);
    const [health, setHealth] = useState(null);

    const [performanceData, setPerformanceData] = useState(null);
    const [performancePeriod, setPerformancePeriod] = useState("daily");

    const loadDashboard = useCallback(async () => {
        const [
            statsData,
            movementResponse,
            lowStockData,
            recentActivity,
            appHealth,
        ] = await Promise.all([
            getDashboardStats(),
            getStockMovement(),
            getLowStock(),
            getRecentActivities(),
            isSuperadmin ? getHealth() : Promise.resolve(null),
        ]);

        setStats(statsData);
        setMovementData(movementResponse.data);
        setMovementPeriod(movementResponse.period);
        setLowStockData(lowStockData);
        setActivities(recentActivity.activities);
        setHealth(appHealth);

    }, [isSuperadmin]);

    const loadPerformance = useCallback(async (period) => {
        const data = await getProductPerformance(period);
        setPerformanceData(data);
    }, []);

    const handleRefresh = useCallback(async () => {
        setRefreshing(true);

        try {
            await Promise.all([
                loadDashboard(),
                loadPerformance(performancePeriod),
            ]);
        } catch (error) {
            console.error("Failed to refresh dashboard:", error);
        } finally {
            setRefreshing(false);
        }
    }, [loadDashboard, loadPerformance, performancePeriod]);

    // Initial dashboard loading
    useEffect(() => {
        setRefreshing(true);

        loadDashboard()
            .catch((error) => {
                console.error("Failed to load dashboard:", error);
            })
            .finally(() => {
                setRefreshing(false);
            });
    }, [loadDashboard]);

    // Load product performance when period changes
    useEffect(() => {
        loadPerformance(performancePeriod).catch((error) => {
            console.error("Failed to load product performance:", error);
        });
    }, [loadPerformance, performancePeriod]);

    return (
        <main className="min-h-full bg-[#090a0b] px-4 py-5 text-white sm:px-6 sm:py-7 xl:px-8">
            <div className="mx-auto max-w-[1600px]">
                <DashboardHeader
                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                />

                <InventoryStats stats={stats} />

                <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.25fr_0.75fr]">
                    <StockMovement
                        movementData={movementData}
                        movementPeriod={movementPeriod}
                    />

                    <LowStockItems
                        items={lowStockData?.items ?? []}
                        total={lowStockData?.total ?? 0}
                    />
                </section>

                {canViewAdminFeatures && (
                    <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[0.85fr_1.15fr]">
                        <QuickActions />
                        <RecentActivities activities={activities} />
                    </section>
                )}

                <section className="mt-4 grid grid-cols-1 gap-4">
                    {isSuperadmin && <ApplicationHealth health={health} />}

                    <ProductPerformance
                        performanceData={performanceData}
                        performancePeriod={performancePeriod}
                        onPeriodChange={setPerformancePeriod}
                    />
                </section>

                <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 pb-2 text-[10px] text-zinc-600"><span className="flex items-center gap-1.5"><ShieldCheck size={12} />StockGuard Admin Console</span><span>Created by : Khairil Anwar</span></footer>
            </div>
        </main>
    );
};

export default OperationalDashboard;
