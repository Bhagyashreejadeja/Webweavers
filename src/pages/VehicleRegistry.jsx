import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Truck,
    Plus,
    Search,
    Filter,
    Info,
    ChevronRight,
    Trash2,
    LayoutGrid,
    List,
    AlertCircle
} from 'lucide-react';
import VehicleForm from '../components/dashboard/VehicleForm';
import { fetchDashboardMetrics } from '../services/dashboardService';

const VehicleRegistry = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const loadVehicles = async () => {
            try {
                const data = await fetchDashboardMetrics();
                setVehicles(data.fleet);
            } catch (err) {
                console.error("Failed to load vehicles", err);
            } finally {
                setLoading(false);
            }
        };
        loadVehicles();
    }, []);

    const handleAddVehicle = (newData) => {
        // In a real app, this would be an API call
        const newVehicle = {
            id: Date.now(),
            ...newData,
            status: 'Ready',
            utilization: 0,
            hours: 0,
            route: null
        };
        setVehicles([newVehicle, ...vehicles]);
        setIsFormOpen(false);
    };

    const filteredVehicles = vehicles.filter(v =>
        v.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.model?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-2 text-brown-500 mb-1">
                        <Truck size={16} />
                        <span className="text-sm font-semibold uppercase tracking-wider">Asset Management</span>
                    </div>
                    <h1 className="text-3xl font-bold text-brown-900 font-display">Vehicle Registry</h1>
                </div>
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-brown-600 text-white rounded-2xl font-bold shadow-lg shadow-brown-200 hover:bg-brown-700 transition-all w-fit"
                >
                    <Plus size={20} />
                    New Vehicle Registration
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
                                placeholder="Search by Plate or Model..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-brown-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm"
                            />
                        </div>
                        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-brown-100 rounded-xl text-brown-700 font-semibold hover:bg-brown-50 transition-all shadow-sm">
                            <Filter size={18} />
                            Filters
                        </button>
                    </div>

                    {/* Desktop Table */}
                    <div className="bg-white rounded-2xl border border-brown-100 shadow-sm overflow-hidden overflow-x-auto">
                        <table className="w-full border-collapse min-w-[900px]">
                            <thead>
                                <tr className="bg-brown-50/70 border-b border-brown-100">
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">Plate</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">Model</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">Type</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Capacity</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-brown-75">
                                {loading ? (
                                    [...Array(5)].map((_, i) => (
                                        <tr key={i}>
                                            <td colSpan="6" className="px-6 py-4">
                                                <div className="h-6 bg-brown-50 animate-pulse rounded-lg w-full" />
                                            </td>
                                        </tr>
                                    ))
                                ) : filteredVehicles.length > 0 ? (
                                    filteredVehicles.map((vehicle) => (
                                        <tr key={vehicle.id} className="hover:bg-brown-50/30 transition-colors group">
                                            <td className="px-6 py-5 border-r border-brown-50">
                                                <span className="inline-block px-3 py-1 bg-brown-100 rounded-lg text-brown-800 font-mono text-sm font-bold">
                                                    {vehicle.plate}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 font-semibold text-brown-900 border-r border-brown-50">{vehicle.model || 'Unknown'}</td>
                                            <td className="px-6 py-5 border-r border-brown-50">
                                                <span className="text-sm text-brown-600">{vehicle.type}</span>
                                            </td>
                                            <td className="px-6 py-5 text-center border-r border-brown-50">
                                                <span className="text-sm font-bold text-brown-700">{vehicle.capacity_kg || '25,000'}</span>
                                            </td>
                                            <td className="px-6 py-5 text-center border-r border-brown-50">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${vehicle.status === 'Ready' || vehicle.status === 'Idle'
                                                    ? 'bg-green-100 text-green-700'
                                                    : vehicle.status === 'Busy'
                                                        ? 'bg-blue-100 text-blue-700'
                                                        : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {vehicle.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-center">
                                                <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-2 hover:bg-brown-100 border border-transparent hover:border-brown-200 rounded-lg text-brown-400 hover:text-brown-700 transition-all">
                                                        <ChevronRight size={18} />
                                                    </button>
                                                    <button className="p-2 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-lg text-brown-400 hover:text-red-500 transition-all">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center text-brown-400">
                                            No vehicles found. Register your first asset!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <VehicleForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleAddVehicle}
            />
        </div>
    );
};

export default VehicleRegistry;
