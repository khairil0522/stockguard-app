import { useEffect, useState } from "react";
import { getDashboardCustomers } from "../services/dashboardService";
import CustomerStats from "../components/dashboard/customer/CustomerStats";
import ActiveBooking from "../components/dashboard/customer/ActiveBooking";
import RecentsBookings from "../components/dashboard/customer/RecentsBooking";
import { ShieldCheck } from "lucide-react";

export default function CustomerDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadDashboard = async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getDashboardCustomers();
            setDashboard(data);
        } catch (err) {
            console.error("Failed to load customer dashboard:", err);
            setError("Failed to load dashboard data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    if (loading) {
        return (
            <main className="min-h-screen bg-[#090a0b] px-4 py-6 text-white sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm text-zinc-400">
                        Loading your dashboard...
                    </p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="min-h-screen bg-[#090a0b] px-4 py-6 text-white sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm text-red-400">{error}</p>

                    <button
                        type="button"
                        onClick={loadDashboard}
                        className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/5"
                    >
                        Try Again
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#090a0b] px-4 py-5 text-white sm:px-6 sm:py-7 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <header className="mb-6 sm:mb-8">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d8ad4d]">
                        Customer Dashboard
                    </p>

                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Welcome Back
                    </h1>

                    <p className="mt-1.5 text-sm text-zinc-400">
                        Manage your bookings and purchase activity.
                    </p>
                </header>

                <CustomerStats dashboard={dashboard} />

                <div className="mt-4">
                    <ActiveBooking booking={dashboard?.active_booking} />
                </div>

                <div className="mt-4">
                    <RecentsBookings bookings={dashboard?.recent_bookings ?? []} />
                </div>
            </div>
            <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 pb-2 text-[10px] text-zinc-600"><span className="flex items-center gap-1.5"><ShieldCheck size={12} />StockGuard Admin Console</span><span>Created by : Khairil Anwar</span></footer>
        </main>
    );
}
