import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, Wrench, Calendar, ChevronDown, AlertCircle } from 'lucide-react';

const MaintenanceForm = ({ isOpen, onClose, onSubmit, vehicles = [] }) => {
    const [formData, setFormData] = useState({
        vehicleId: '',
        issue: '',
        date: new Date().toISOString().split('T')[0],
        cost: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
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
                                <Wrench size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-brown-900 font-display">Log Maintenance/Service</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-brown-100 rounded-full transition-colors text-brown-400 hover:text-brown-600"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        <div className="space-y-4">
                            {/* Select Vehicle */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                    <Truck size={14} /> Vehicle Name/Plate
                                </label>
                                <div className="relative">
                                    <select
                                        required
                                        name="vehicleId"
                                        value={formData.vehicleId}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 appearance-none focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                    >
                                        <option value="">Choose a vehicle</option>
                                        {vehicles.filter(v => v.status !== 'In Shop').map(v => (
                                            <option key={v.id} value={v.id}>{v.plate} — {v.model}</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Issue/Service */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                    Issue/Service Description
                                </label>
                                <textarea
                                    required
                                    name="issue"
                                    value={formData.issue}
                                    onChange={handleChange}
                                    placeholder="e.g. Engine oil change, Brake pad replacement..."
                                    rows="3"
                                    className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 placeholder:text-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {/* Date */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                        <Calendar size={14} /> Date
                                    </label>
                                    <input
                                        required
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                    />
                                </div>

                                {/* Estimated Cost */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-brown-700">Estimated Cost (₹)</label>
                                    <input
                                        type="number"
                                        name="cost"
                                        value={formData.cost}
                                        onChange={handleChange}
                                        placeholder="Optional"
                                        className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 placeholder:text-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Tip/Info */}
                        <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100">
                            <AlertCircle size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                            <p className="text-xs text-amber-700 italic">
                                <strong>Auto-Hide Rule:</strong> Saving this entry will mark the vehicle as <strong>"In Shop"</strong>. It will be hidden from the Trip Dispatcher until maintenance is completed.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-end gap-3 pt-4 border-t border-brown-50">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-6 py-2.5 text-sm font-semibold text-brown-600 hover:bg-brown-50 rounded-xl transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-8 py-2.5 bg-brown-600 text-white text-sm font-semibold rounded-xl shadow-lg shadow-brown-200 hover:bg-brown-700 hover:shadow-brown-300 active:scale-95 transition-all"
                            >
                                Create
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default MaintenanceForm;
