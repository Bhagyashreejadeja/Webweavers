import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Search,
    Filter,
    ShieldCheck,
    Info,
    ChevronRight,
    AlertTriangle,
    CheckCircle2,
    Calendar,
    Activity,
    ShieldAlert
} from 'lucide-react';
import { fetchDrivers } from '../services/dashboardService';

const DriverRegistry = () => {
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchDrivers();
                setDrivers(data);
            } catch (err) {
                console.error("Failed to load drivers", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const isLicenseExpired = (expiryDate) => {
        return new Date(expiryDate) < new Date();
    };

    const filteredDrivers = drivers.filter(d =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.license.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-2 text-brown-500 mb-1">
                        <Users size={16} />
                        <span className="text-sm font-semibold uppercase tracking-wider">Driver Performance & Safety Profiles</span>
                    </div>
                    <h1 className="text-3xl font-bold text-brown-900 font-display">Fleet Flow</h1>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Information Column */}
                <div className="lg:col-span-1 space-y-6">



                </div>

                {/* Main Content Column */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Search & Filters */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brown-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by Name or License..."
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
                                Filter
                            </button>
                            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-brown-100 rounded-xl text-brown-700 font-semibold hover:bg-brown-50 transition-all shadow-sm">
                                Sort by...
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-2xl border border-brown-100 shadow-sm overflow-hidden overflow-x-auto">
                        <table className="w-full border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-brown-50/70 border-b border-brown-100">
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">Name</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-left">License#</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Expiry</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Completion %</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Safety Score</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Issues</th>
                                    <th className="px-6 py-5 text-xs font-bold text-brown-500 uppercase tracking-wider text-center">Duty Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-brown-75">
                                {loading ? (
                                    [...Array(4)].map((_, i) => (
                                        <tr key={i}>
                                            <td colSpan="7" className="px-6 py-4">
                                                <div className="h-6 bg-brown-50 animate-pulse rounded-lg w-full" />
                                            </td>
                                        </tr>
                                    ))
                                ) : filteredDrivers.length > 0 ? (
                                    filteredDrivers.map((driver) => {
                                        const expired = isLicenseExpired(driver.expiry);
                                        return (
                                            <tr key={driver.id} className="hover:bg-brown-50/30 transition-colors group">
                                                <td className="px-6 py-5 border-r border-brown-50">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-brown-100 rounded-full flex items-center justify-center text-brown-600 font-bold text-xs uppercase">
                                                            {driver.name.charAt(0)}
                                                        </div>
                                                        <span className="font-bold text-brown-900">{driver.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-sm font-mono text-brown-600 uppercase border-r border-brown-50">{driver.license}</td>
                                                <td className="px-6 py-5 text-center border-r border-brown-50">
                                                    <div className={`flex items-center justify-center gap-2 text-xs font-semibold ${expired ? 'text-red-500' : 'text-brown-500'}`}>
                                                        {expired ? <ShieldAlert size={14} /> : <Calendar size={14} />}
                                                        {new Date(driver.expiry).toLocaleDateString('en-GB', { year: '2-digit', month: '2-digit' })}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-center border-r border-brown-50">
                                                    <span className="text-sm font-bold text-brown-800">{driver.completion}%</span>
                                                </td>
                                                <td className="px-6 py-5 text-center border-r border-brown-50">
                                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">
                                                        <CheckCircle2 size={12} />
                                                        {driver.safety}%
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-center border-r border-brown-50">
                                                    <span className={`text-sm font-bold ${driver.complaints > 2 ? 'text-red-600' : 'text-brown-800'}`}>
                                                        {driver.complaints}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <div className={`w-2 h-2 rounded-full ${driver.duty === 'On Duty' ? 'bg-green-500 animate-pulse' :
                                                            driver.duty === 'Taking a Break' ? 'bg-amber-500' : 'bg-red-500'
                                                            }`} />
                                                        <span className="text-xs font-bold text-brown-700">{driver.duty}</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-12 text-center text-brown-400">
                                            No drivers found matching your search.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DriverRegistry;
