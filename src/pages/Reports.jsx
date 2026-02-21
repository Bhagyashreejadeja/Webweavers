import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart3,
    TrendingUp,
    Fuel,
    PieChart,
    ArrowUpRight,
    Download,
    Calendar,
    Info,
    AlertCircle,
    DollarSign,
    Zap
} from 'lucide-react';
import { fetchFinancialReports } from '../services/dashboardService';

const Reports = () => {
    const [reports, setReports] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchFinancialReports();
                setReports(data);
            } catch (err) {
                console.error("Failed to load financial reports", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse space-y-8">
                <div className="h-10 bg-brown-100 rounded-xl w-48" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <div key={i} className="h-32 bg-brown-50 rounded-2xl" />)}
                </div>
                <div className="h-96 bg-brown-50 rounded-2xl" />
            </div>
        );
    }

    const { kpis, monthlySummary, trends } = reports;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 text-brown-500 mb-1">
                        <BarChart3 size={16} />
                        <span className="text-sm font-semibold uppercase tracking-wider">Operational Analytics & Financial Reports</span>
                    </div>
                    <h1 className="text-3xl font-bold text-brown-900 font-display">Fleet Flow</h1>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-brown-600 text-white rounded-2xl font-bold shadow-lg shadow-brown-200 hover:bg-brown-700 transition-all">
                    <Download size={20} />
                    Download Reports
                </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Fuel Cost', value: `Rs. ${kpis.fuelCost}`, icon: Fuel, color: 'text-amber-600', bg: 'bg-amber-100' },
                    { label: 'Fleet ROI', value: kpis.roi, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-100' },
                    { label: 'Utilization Rate', value: kpis.utilization, icon: Activity, color: 'text-blue-600', bg: 'bg-blue-100' },
                ].map((kpi, idx) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={kpi.label}
                        className="bg-white p-6 rounded-2xl border border-brown-100 shadow-sm flex items-center justify-between"
                    >
                        <div>
                            <p className="text-sm font-semibold text-brown-500 mb-1">{kpi.label}</p>
                            <h3 className="text-2xl font-bold text-brown-900">{kpi.value}</h3>
                        </div>
                        <div className={`p-4 ${kpi.bg} ${kpi.color} rounded-2xl`}>
                            <kpi.icon size={24} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Charts & Analytics */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Fuel Efficiency Chart (Placeholder/SVG) */}
                    <div className="bg-white p-6 rounded-2xl border border-brown-100 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-bold text-brown-900 flex items-center gap-2">
                                <Zap size={18} className="text-amber-500" />
                                Fuel Efficiency Trend (km/L)
                            </h3>
                            <button className="text-sm font-semibold text-brown-500 flex items-center gap-1">
                                Last 7 Days <ChevronRight size={14} />
                            </button>
                        </div>
                        <div className="h-64 flex items-end justify-between gap-4 px-4 relative">
                            {/* Simple SVG Chart Background */}
                            <svg className="absolute inset-0 w-full h-full text-brown-50/50" preserveAspectRatio="none">
                                <line x1="0" y1="25%" x2="100%" y2="25%" stroke="currentColor" strokeDasharray="4 4" />
                                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeDasharray="4 4" />
                                <line x1="0" y1="75%" x2="100%" y2="75%" stroke="currentColor" strokeDasharray="4 4" />
                            </svg>
                            {/* Realistic Bar/Line hybrid visualization */}
                            {trends?.fuelEfficiency?.length > 0 ? (
                                trends.fuelEfficiency.map((val, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center group">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${(val / 20) * 100}%` }}
                                            transition={{ type: 'spring', damping: 15, stiffness: 100 }}
                                            className="w-full max-w-[44px] bg-amber-400 rounded-t-xl hover:bg-amber-500 transition-all relative shadow-sm"
                                        >
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap text-[10px] font-black text-white bg-slate-900 px-2 py-1 rounded-lg shadow-lg z-10">
                                                {val} km/L
                                            </div>
                                        </motion.div>
                                        <span className="text-[10px] font-black text-brown-400 mt-3 uppercase tracking-tighter">Day {i + 1}</span>
                                    </div>
                                ))
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-brown-300 text-xs italic">
                                    No data available for the selected period
                                </div>
                            )}

                        </div>
                    </div>

                    {/* Financial Summary Table */}
                    <div className="w-full bg-white rounded-2xl border border-brown-100 shadow-sm overflow-hidden">
                        <div className="px-6 py-5 border-b border-brown-50 flex items-center justify-between bg-brown-50/50">
                            <h3 className="text-lg font-bold text-brown-900">Financial Summary of Month</h3>
                            <div className="flex items-center gap-2 text-xs font-bold text-brown-400">
                                <Calendar size={14} /> FEB 2026
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse min-w-[800px]">
                                <thead>
                                    <tr className="bg-brown-50/70 border-b border-brown-100 text-xs font-bold text-brown-500 uppercase tracking-wider">
                                        <th className="px-6 py-5 text-left">Month</th>
                                        <th className="px-6 py-5 text-center">Revenue</th>
                                        <th className="px-6 py-5 text-center">Fuel Cost</th>
                                        <th className="px-6 py-5 text-center">Maintenance</th>
                                        <th className="px-6 py-5 text-center">Net Profit</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-brown-75 text-sm">
                                    {monthlySummary.map((item, i) => (
                                        <tr key={i} className="hover:bg-brown-50/30 transition-colors">
                                            <td className="px-6 py-5 font-bold text-brown-900 border-r border-brown-50">{item.month}</td>
                                            <td className="px-6 py-5 font-semibold text-green-600 text-center border-r border-brown-50">Rs. {(item.revenue / 100000).toFixed(0)}L</td>
                                            <td className="px-6 py-5 text-brown-600 text-center border-r border-brown-50">Rs. {(item.fuel / 100000).toFixed(0)}L</td>
                                            <td className="px-6 py-5 text-brown-600 text-center border-r border-brown-50">Rs. {(item.maintenance / 100000).toFixed(0)}L</td>
                                            <td className="px-6 py-5 font-bold text-brown-900 text-center bg-brown-50/30">Rs. {(item.profit / 100000).toFixed(0)}L</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Educational/Side Info Sidebar */}
                <div className="space-y-6">



                </div>
            </div>
        </div>
    );
};

// Simple icon alias for Activity
const Activity = ({ size = 24, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
);


const ChevronRight = ({ size = 24, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right">
        <path d="m9 18 6-6-6-6" />
    </svg>
);


export default Reports;
