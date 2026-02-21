import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, User, MapPin, Weight, Fuel, AlertTriangle, ChevronDown } from 'lucide-react';

const TripForm = ({ isOpen, onClose, onSubmit, vehicles = [], drivers = [] }) => {
    const [formData, setFormData] = useState({
        vehicleId: '',
        driverId: '',
        cargoWeight: '',
        origin: '',
        destination: '',
        estimatedFuel: ''
    });

    const [error, setError] = useState('');
    const [selectedVehicle, setSelectedVehicle] = useState(null);

    useEffect(() => {
        if (formData.vehicleId) {
            const v = vehicles.find(veh => veh.id === parseInt(formData.vehicleId));
            setSelectedVehicle(v);
        } else {
            setSelectedVehicle(null);
        }
    }, [formData.vehicleId, vehicles]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when weight or vehicle changes
        if (name === 'cargoWeight' || name === 'vehicleId') {
            setError('');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Weight Validation
        if (selectedVehicle && parseFloat(formData.cargoWeight) > selectedVehicle.capacity_kg) {
            setError(`Too heavy! Max load capacity for this ${selectedVehicle.model} (${selectedVehicle.plate}) is ${selectedVehicle.capacity_kg}kg.`);
            return;
        }


        onSubmit(formData);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-900/40 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-brown-100"
                >
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-brown-50 flex items-center justify-between bg-brown-50/30">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-brown-100 rounded-lg text-brown-600">
                                <MapPin size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-brown-900 font-display">New Trip Dispatch</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-brown-100 rounded-full transition-colors text-brown-400 hover:text-brown-600"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Operational Guardrails Section */}
                    <div className="px-6 py-4 bg-amber-50/50 border-b border-amber-100/50">
                        <div className="flex items-center gap-2 text-amber-800 mb-2">
                            <AlertTriangle size={16} />
                            <span className="text-xs font-bold uppercase tracking-wider">Operational Guardrails</span>
                        </div>
                        <p className="text-[10px] text-amber-700 leading-relaxed italic">
                            Only "Ready" vehicles and compliant drivers (valid license, not suspended) are shown below.
                            The system prevents over-loading based on vehicle capacity.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Select Vehicle */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-brown-500 uppercase tracking-widest flex items-center gap-2">
                                    <Truck size={14} /> Vehicle Asset
                                </label>
                                <div className="relative group">
                                    <select
                                        required
                                        name="vehicleId"
                                        value={formData.vehicleId}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-brown-100 rounded-xl text-brown-900 appearance-none focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm group-hover:border-brown-200"
                                    >
                                        <option value="">Choose a vehicle</option>
                                        {vehicles.filter(v => v.status === 'Ready').map(v => (
                                            <option key={v.id} value={v.id}>{v.plate} — {v.model} ({v.capacity_kg}kg Capacity)</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-400 pointer-events-none transition-transform group-focus-within:rotate-180" />
                                </div>
                            </div>

                            {/* Select Driver */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-brown-500 uppercase tracking-widest flex items-center gap-2">
                                    <User size={14} /> Assigned Pilot
                                </label>
                                <div className="relative group">
                                    <select
                                        required
                                        name="driverId"
                                        value={formData.driverId}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-brown-100 rounded-xl text-brown-900 appearance-none focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm group-hover:border-brown-200"
                                    >
                                        <option value="">Choose a pilot</option>
                                        {drivers.filter(d =>
                                            d.status === 'Ready' &&
                                            d.duty !== 'Suspended' &&
                                            new Date(d.expiry) >= new Date()
                                        ).map(d => (
                                            <option key={d.id} value={d.id}>{d.name} (Valid License)</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-400 pointer-events-none transition-transform group-focus-within:rotate-180" />
                                </div>
                            </div>

                            {/* Cargo Weight */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-brown-500 uppercase tracking-widest flex items-center gap-2">
                                    <Weight size={14} /> Cargo Load (kg)
                                </label>
                                <div className="relative">
                                    <input
                                        required
                                        type="number"
                                        name="cargoWeight"
                                        value={formData.cargoWeight}
                                        onChange={handleChange}
                                        placeholder="e.g. 15000"
                                        className={`w-full px-4 py-3 bg-white border rounded-xl text-brown-900 placeholder:text-brown-200 focus:outline-none focus:ring-2 focus:ring-brown-400 transition-all shadow-sm ${error ? 'border-red-400 ring-red-50' : 'border-brown-100 hover:border-brown-200'}`}
                                    />
                                    {selectedVehicle && (
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-brown-400 uppercase">
                                            Max: {selectedVehicle.capacity_kg}kg
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Fuel Cost */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-brown-500 uppercase tracking-widest flex items-center gap-2">
                                    <Fuel size={14} /> Est. Fuel Budget
                                </label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-400 text-sm font-semibold">₹</div>
                                    <input
                                        required
                                        type="number"
                                        name="estimatedFuel"
                                        value={formData.estimatedFuel}
                                        onChange={handleChange}
                                        placeholder="5000"
                                        className="w-full pl-8 pr-4 py-3 bg-white border border-brown-100 rounded-xl text-brown-900 placeholder:text-brown-200 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm hover:border-brown-200"
                                    />
                                </div>
                            </div>

                            {/* Origin */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-brown-500 uppercase tracking-widest flex items-center gap-2">
                                    <MapPin size={14} /> Pickup Point
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="origin"
                                    value={formData.origin}
                                    onChange={handleChange}
                                    placeholder="Source city or hub..."
                                    className="w-full px-4 py-3 bg-white border border-brown-100 rounded-xl text-brown-900 placeholder:text-brown-200 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm hover:border-brown-200"
                                />
                            </div>

                            {/* Destination */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-brown-500 uppercase tracking-widest flex items-center gap-2">
                                    <MapPin size={14} /> Dropoff Point
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="destination"
                                    value={formData.destination}
                                    onChange={handleChange}
                                    placeholder="Destination city or client..."
                                    className="w-full px-4 py-3 bg-white border border-brown-100 rounded-xl text-brown-900 placeholder:text-brown-200 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all shadow-sm hover:border-brown-200"
                                />
                            </div>
                        </div>

                        {/* Error Message */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                                        <AlertTriangle size={18} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-xs font-bold uppercase tracking-tight">Load Violation Detected</p>
                                        <p className="text-[11px] leading-relaxed opacity-90">{error}</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Actions */}
                        <div className="flex items-center justify-between gap-3 pt-6 border-t border-brown-50">
                            <p className="text-[10px] text-brown-400 font-medium max-w-[200px]">
                                By confirming, the vehicle and driver will be marked as "Busy" until completion.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-6 py-3 text-sm font-bold text-brown-600 hover:bg-brown-50 rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-8 py-3 bg-brown-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-brown-200 hover:bg-brown-700 hover:shadow-brown-300 active:scale-98 transition-all"
                                >
                                    Launch Dispatch
                                </button>
                            </div>
                        </div>
                    </form>

                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default TripForm;
