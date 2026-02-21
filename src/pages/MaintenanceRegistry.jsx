import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Wrench,
    Plus,
    Search,
    Filter,
    Info,
    ChevronRight,
    HeartPulse,
    AlertTriangle,
    Clock
} from 'lucide-react';
import MaintenanceForm from '../components/dashboard/MaintenanceForm';
import { fetchMaintenanceLogs, fetchVehicles, createMaintenanceLog } from '../services/dashboardService';

const MaintenanceRegistry = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [logs, setLogs] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const loadData = async () => {
            try {
                const [logsData, vehiclesData] = await Promise.all([
                    fetchMaintenanceLogs(),
                    fetchVehicles()
                ]);
                setLogs(logsData);
                setVehicles(vehiclesData);
            } catch (err) {
                console.error("Failed to load maintenance data", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const handleCreateLog = async (newData) => {
        setLoading(true);
        try {
            const newLog = await createMaintenanceLog(newData);
            setLogs([newLog, ...logs]);
            setIsFormOpen(false);
            // Refresh vehicles to reflect "In Shop" status
            const updatedVehicles = await fetchVehicles();
            setVehicles(updatedVehicles);
        } catch (err) {
            console.error("Failed to create maintenance log", err);
        } finally {
            setLoading(false);
        }
    };

    const filteredLogs = logs.filter(l =>
        l.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.issue.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-2 text-brown-500 mb-1">
                        <Wrench size={16} />
                        <span className="text-sm font-semibold uppercase tracking-wider">Maintenance & Service Logs</span>
                    </div>
                    <h1 className="text-3xl font-bold text-brown-900 font-display">Fleet Flow</h1>
                </div>
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-brown-600 text-white rounded-2xl font-bold shadow-lg shadow-brown-200 hover:bg-brown-700 transition-all w-fit"
                >
                    <Plus size={20} />
                    Create New Service
                </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Information Column */}
                <div className="lg:col-span-1 space-y-6">




                </div>

                {/* Main Registry Column */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Search & Filters */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brown-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by Plate or Issue..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-brown-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-brown-100 rounded-xl text-brown-700 font-semibold hover:bg-brown-50 transition-all shadow-sm">
                                <Filter size={18} />
                                Group by
                            </button>
                            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-brown-100 rounded-xl text-brown-700 font-semibold hover:bg-brown-50 transition-all shadow-sm">
                                <Filter size={18} />
                                Filter
                            </button>
                            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-brown-100 rounded-xl text-brown-700 font-semibold hover:bg-brown-50 transition-all shadow-sm">
                                <Filter size={18} />
                                Sort by...
                            </button>
                        </div>

                    </div>

                    {/* Desktop Table */}
                    <div className="bg-white rounded-2xl border border-brown-100 shadow-sm overflow-hidden overflow-x-auto">
                        <table className="w-full border-collapse min-w-[900px]">
                            <thead>
                                <tr className="bg-brown-50/70 border-b border-brown-100">
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">Log ID</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">Vehicle</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">Issue/Service</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Date</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Cost</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-brown-75">
                                {loading && logs.length === 0 ? (
                                    [...Array(5)].map((_, i) => (
                                        <tr key={i}>
                                            <td colSpan="6" className="px-6 py-4 text-center">
                                                <div className="h-6 bg-brown-50 animate-pulse rounded-lg w-full" />
                                            </td>
                                        </tr>
                                    ))
                                ) : filteredLogs.length > 0 ? (
                                    filteredLogs.map((log) => (
                                        <tr key={log.id} className="hover:bg-brown-50/30 transition-colors group">
                                            <td className="px-6 py-5 border-r border-brown-50">
                                                <span className="font-mono font-bold text-brown-900">#{log.id}</span>
                                            </td>
                                            <td className="px-6 py-5 border-r border-brown-50">
                                                <span className="inline-block px-2 py-0.5 bg-brown-100 rounded text-xs font-bold text-brown-700">
                                                    {log.vehiclePlate}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-sm font-semibold text-brown-900 border-r border-brown-50">{log.issue}</td>
                                            <td className="px-6 py-5 text-center text-sm text-brown-500 border-r border-brown-50">
                                                {new Date(log.date).toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit' })}
                                            </td>
                                            <td className="px-6 py-5 text-center border-r border-brown-50">
                                                <span className="text-sm font-bold text-brown-800">
                                                    {log.cost ? `₹${(log.cost / 1000).toFixed(0)}k` : '—'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-center">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${log.status === 'Completed'
                                                    ? 'bg-green-100 text-green-700'
                                                    : log.status === 'In Progress'
                                                        ? 'bg-amber-100 text-amber-700'
                                                        : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {log.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center text-brown-400">
                                            No maintenance records found. Keep your fleet healthy!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <MaintenanceForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleCreateLog}
                vehicles={vehicles}
            />
        </div>
    );
};

export default MaintenanceRegistry;
