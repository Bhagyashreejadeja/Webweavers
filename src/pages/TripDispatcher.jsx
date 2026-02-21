import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Truck,
    Send,
    Plus,
    Search,
    Filter,
    MapPin,
    ChevronRight,
    Activity,
    AlertCircle,
    ArrowRightLeft
} from 'lucide-react';

import TripForm from '../components/dashboard/TripForm';
import { fetchTrips, fetchVehicles, fetchDrivers, createTrip } from '../services/dashboardService';

const TripDispatcher = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [trips, setTrips] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const loadData = async () => {
            try {
                const [tripsData, vehiclesData, driversData] = await Promise.all([
                    fetchTrips(),
                    fetchVehicles(),
                    fetchDrivers()
                ]);
                setTrips(tripsData);
                setVehicles(vehiclesData);
                setDrivers(driversData);
            } catch (err) {
                console.error("Failed to load dispatcher data", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const handleDispatchTrip = async (newData) => {
        setLoading(true);
        try {
            const vehicle = vehicles.find(v => v.id === parseInt(newData.vehicleId));
            const newTrip = await createTrip({
                ...newData,
                fleetType: vehicle?.type || 'Truck'
            });
            setTrips([newTrip, ...trips]);
            setIsFormOpen(false);
        } catch (err) {
            console.error("Failed to dispatch trip", err);
        } finally {
            setLoading(false);
        }
    };

    const filteredTrips = trips.filter(t =>
        t.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.fleetType.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-2 text-brown-500 mb-1">
                        <ArrowRightLeft size={16} />
                        <span className="text-sm font-semibold uppercase tracking-wider">Logistics Control</span>
                    </div>
                    <h1 className="text-3xl font-bold text-brown-900 font-display">Fleet Flow</h1>
                </div>
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-brown-600 text-white rounded-2xl font-bold shadow-lg shadow-brown-200 hover:bg-brown-700 transition-all w-fit"
                >
                    <Send size={20} />
                    New Trip Dispatch
                </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Information Column */}
                <div className="lg:col-span-1 space-y-6">



                </div>

                {/* Main Dispatcher Column */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Search & Filters */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brown-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by Origin or Destination..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-brown-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-brown-100 rounded-xl text-brown-700 font-semibold hover:bg-brown-50 transition-all shadow-sm">
                                <Filter size={18} />
                                Group
                            </button>
                            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-brown-100 rounded-xl text-brown-700 font-semibold hover:bg-brown-50 transition-all shadow-sm">
                                Sort
                            </button>
                        </div>
                    </div>

                    {/* Desktop Trip Table */}
                    <div className="bg-white rounded-2xl border border-brown-100 shadow-sm overflow-hidden overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-brown-50/50">
                                    <th className="px-6 py-4 text-xs font-bold text-brown-400 uppercase tracking-wider">Trip ID</th>
                                    <th className="px-6 py-4 text-xs font-bold text-brown-400 uppercase tracking-wider">Fleet Type</th>
                                    <th className="px-6 py-4 text-xs font-bold text-brown-400 uppercase tracking-wider">Origin</th>
                                    <th className="px-6 py-4 text-xs font-bold text-brown-400 uppercase tracking-wider">Destination</th>
                                    <th className="px-6 py-4 text-xs font-bold text-brown-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-brown-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-brown-50">
                                {loading && trips.length === 0 ? (
                                    [...Array(5)].map((_, i) => (
                                        <tr key={i}>
                                            <td colSpan="6" className="px-6 py-4">
                                                <div className="h-6 bg-brown-50 animate-pulse rounded-lg w-full" />
                                            </td>
                                        </tr>
                                    ))
                                ) : filteredTrips.length > 0 ? (
                                    filteredTrips.map((trip) => (
                                        <tr key={trip.id} className="hover:bg-brown-50/30 transition-colors group">
                                            <td className="px-6 py-4">
                                                <span className="font-mono font-bold text-brown-900">#TRP-{trip.id.toString().padStart(3, '0')}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="p-1.5 bg-brown-100 rounded-lg text-brown-600">
                                                        <Truck size={14} />
                                                    </div>
                                                    <span className="font-semibold text-brown-900">{trip.fleetType}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-brown-600">{trip.origin}</td>
                                            <td className="px-6 py-4 text-sm text-brown-600">{trip.destination}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${trip.status === 'Completed'
                                                    ? 'bg-green-100 text-green-700'
                                                    : trip.status === 'On way'
                                                        ? 'bg-blue-100 text-blue-700'
                                                        : trip.status === 'Scheduled'
                                                            ? 'bg-amber-100 text-amber-700'
                                                            : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {trip.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <button className="p-2 hover:bg-brown-100 border border-transparent hover:border-brown-200 rounded-lg text-brown-400 hover:text-brown-700 transition-all">
                                                    <ChevronRight size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center text-brown-400">
                                            No active trips. Dispatch your first delivery!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <TripForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleDispatchTrip}
                vehicles={vehicles}
                drivers={drivers}
            />
        </div>
    );
};

export default TripDispatcher;
