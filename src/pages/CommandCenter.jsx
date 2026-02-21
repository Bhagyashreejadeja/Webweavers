import React from 'react';
import { motion } from 'framer-motion';
import {
    Activity,
    AlertTriangle,
    Truck,
    Zap,
    Map as MapIcon,
    BarChart3,
    ChevronRight,
    ArrowUpRight,
    ArrowDownRight,
    LayoutDashboard
} from 'lucide-react';
import { useFleetStore } from '../store/fleetStore';
import StressChart from '../components/analytics/StressChart';
import RoadHealthMap from '../components/analytics/RoadHealthMap';

const KpiCard = ({ label, value, subValue, icon: Icon, trend, trendValue, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
    >
        <div className="flex items-start justify-between">
            <div>
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">{label}</p>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{value}</h3>
                <p className="text-[10px] text-slate-400 font-bold mt-1">{subValue}</p>
            </div>
            <div className="p-3 bg-slate-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Icon size={24} />
            </div>
        </div>

        {trend && (
            <div className={`mt-4 flex items-center gap-1.5 ${trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
                {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span className="text-[10px] font-black uppercase tracking-widest">{trendValue}</span>
                <span className="text-[10px] text-slate-300 font-bold ml-1">vs target</span>
            </div>
        )}
    </motion.div>
);

const CommandCenter = () => {
    const kpis = useFleetStore((state) => state.kpis);

    return (
        <div className="max-w-7xl mx-auto px-6 py-8 pb-20 space-y-10">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 text-indigo-600 mb-1">
                        <BarChart3 size={16} />
                        <span className="text-[11px] font-black uppercase tracking-[0.2em]">Executive Analytics Node</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter font-display italic">COMMAND CENTER</h1>
                    <p className="text-sm text-slate-400 font-bold mt-1">Strategic Fleet Intelligence & Infrastructure Risk Matrix</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-5 py-3 bg-white border-2 border-slate-100 rounded-2xl flex items-center gap-3 shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">LIVE FEED ACTIVE</span>
                    </div>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard
                    label="Active Fleet"
                    value={kpis.activeFleet}
                    subValue="Units in Operation"
                    icon={Truck}
                    trend="up"
                    trendValue="+12%"
                    delay={0.1}
                />
                <KpiCard
                    label="Maintenance Alerts"
                    value={kpis.maintenanceAlerts}
                    subValue="Critical Service Due"
                    icon={AlertTriangle}
                    trend="down"
                    trendValue="-4%"
                    delay={0.2}
                />
                <KpiCard
                    label="Fleet Utilization"
                    value={`${kpis.utilizationRate}%`}
                    subValue="Efficiency across node"
                    icon={Activity}
                    trend="up"
                    trendValue="+5.2%"
                    delay={0.3}
                />
                <KpiCard
                    label="Infrastructure Risk"
                    value={`${kpis.infrastructureRisk}%`}
                    subValue="Damage Probability"
                    icon={Zap}
                    trend={kpis.infrastructureRisk > 30 ? 'down' : 'up'}
                    trendValue={kpis.infrastructureRisk > 30 ? 'CRITICAL' : 'STABLE'}
                    delay={0.4}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Stress Analytics Column */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3 italic">
                                <LayoutDashboard className="text-indigo-600" /> VEHICLE STRESS INDEX
                            </h2>
                            <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest leading-none">Actual Odometer vs Calculated Stress</p>
                        </div>
                        <button className="text-[10px] font-black text-slate-400 flex items-center gap-1 hover:text-indigo-600 transition-colors uppercase tracking-widest">
                            View all assets <ChevronRight size={14} />
                        </button>
                    </div>
                    <StressChart />
                </motion.div>

                {/* Road Health Infrastructure Column */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3 italic">
                                <MapIcon className="text-indigo-600" /> ROAD HEALTH MATRIX
                            </h2>
                            <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest leading-none">Environmental Infrastructure Monitoring</p>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        </div>
                    </div>
                    <RoadHealthMap />
                    <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                        <div className="flex gap-4">
                            <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-black text-[10px]">!</div>
                            <div>
                                <h4 className="text-xs font-black text-indigo-900 uppercase tracking-widest mb-1">State-Aware Notification</h4>
                                <p className="text-[10px] text-indigo-700/80 font-bold leading-relaxed">
                                    Click on any route segment above to simulate a driver reporting a new hazard. The Infrastructure Risk KPI will update globally across all portals.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* System Tag */}
            <div className="text-center opacity-30">
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">FleetFlow Executive Kernel // Node v4.0.0-PRO</p>
            </div>
        </div>
    );
};

export default CommandCenter;
