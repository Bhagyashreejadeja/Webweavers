import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, AlertTriangle, Calendar } from 'lucide-react';

import KPICard from '../components/dashboard/KPICard';
import FiltersBar from '../components/dashboard/FiltersBar';
import FleetSummaryGrid from '../components/dashboard/FleetSummaryGrid';
import PendingCargoCard from '../components/dashboard/PendingCargoCard';
import { KPISkeletons, FleetSkeletons, CargoSkeletons } from '../components/dashboard/Skeletons';
import { fetchDashboardMetrics } from '../services/dashboardService';

const KPI_CONFIG = [
    {
        key: 'activeFleet',
        title: 'Active Fleet',
        icon: 'truck',
        trend: 3,
        subtext: '↑ 2 vehicles since yesterday',
        suffix: '',
    },
    {
        key: 'maintenanceAlerts',
        title: 'Maintenance Alerts',
        icon: 'bell',
        trend: -1,
        subtext: '1 resolved today',
        suffix: '',
    },
    {
        key: 'utilizationRate',
        title: 'Utilization Rate',
        icon: 'activity',
        trend: 5,
        subtext: 'Fleet efficiency this week',
        suffix: '%',
        isUtilization: true,
    },
    {
        key: 'pendingCargo',
        title: 'Pending Cargo',
        icon: 'package',
        trend: 0,
        subtext: '2 high priority',
        suffix: '',
    },
];

// Debounce hook
function useDebounce(value, delay) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return debounced;
}

const Dashboard = () => {
    const [filters, setFilters] = useState({ vehicleType: 'ALL', status: 'ALL' });
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);

    const debouncedFilters = useDebounce(filters, 300);

    const fetchData = useCallback(async (f = debouncedFilters) => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchDashboardMetrics(f);
            setData(result);
            setLastUpdated(new Date());
        } catch (err) {
            setError('Failed to load dashboard data. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [debouncedFilters]);

    // Initial + filter-change fetch
    useEffect(() => {
        fetchData(debouncedFilters);
    }, [debouncedFilters]);

    const now = useMemo(() => {
        const d = new Date();
        return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
    }, []);

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

            {/* Page Title */}
            <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start justify-between flex-wrap gap-4"
            >
                <div>
                    <h1 className="text-2xl font-bold text-brown-900 font-display">Fleet Dashboard</h1>
                    <div className="flex items-center gap-1.5 text-sm text-brown-400 mt-1">
                        <Calendar size={13} />
                        <span>{now}</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {lastUpdated && (
                        <span className="text-xs text-brown-400">
                            Updated {lastUpdated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    )}
                    <motion.button
                        id="refresh-btn"
                        onClick={() => fetchData(debouncedFilters)}
                        disabled={loading}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white border border-brown-200 rounded-xl text-sm font-semibold text-brown-700
              hover:bg-brown-50 hover:border-brown-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                    >
                        <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                        Refresh
                    </motion.button>
                </div>
            </motion.div>

            {/* Error Banner */}
            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-5 py-3"
                    >
                        <AlertTriangle size={16} className="text-red-500 flex-shrink-0" />
                        <span className="text-sm text-red-600 font-medium">{error}</span>
                        <button
                            onClick={() => fetchData(debouncedFilters)}
                            className="ml-auto text-xs font-semibold text-red-600 underline hover:no-underline"
                        >
                            Retry
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Filters */}
            <FiltersBar filters={filters} onFilterChange={setFilters} />

            {/* KPI Cards */}
            <section>
                {loading ? (
                    <KPISkeletons />
                ) : (
                    <motion.div
                        key="kpi-grid"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {KPI_CONFIG.map((cfg, i) => (
                            <KPICard
                                key={cfg.key}
                                title={cfg.title}
                                value={data?.metrics[cfg.key] ?? 0}
                                suffix={cfg.suffix}
                                icon={cfg.icon}
                                trend={cfg.trend}
                                subtext={cfg.subtext}
                                isUtilization={cfg.isUtilization}
                                delay={i * 0.1}
                            />
                        ))}
                    </motion.div>
                )}
            </section>

            {/* Analytics / Fleet + Cargo */}
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Fleet Grid — takes 2/3 */}
                <div className="xl:col-span-2">
                    {loading ? <FleetSkeletons /> : <FleetSummaryGrid vehicles={data?.fleet ?? []} />}
                </div>

                {/* Pending Cargo — takes 1/3 */}
                <div className="xl:col-span-1">
                    {loading ? <CargoSkeletons /> : <PendingCargoCard cargoList={data?.cargo ?? []} />}
                </div>
            </section>

        </main>
    );
};

export default Dashboard;
