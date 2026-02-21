import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, Hash, Gauge, Weight, ChevronDown } from 'lucide-react';

const VehicleForm = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        plate: '',
        model: '',
        type: 'Truck',
        capacity_kg: '',
        initialOdometer: ''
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
                                <Truck size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-brown-900 font-display">New Vehicle Registration</h2>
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* License Plate */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                    <Hash size={14} /> License Plate
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="plate"
                                    value={formData.plate}
                                    onChange={handleChange}
                                    placeholder="e.g. MH-12-AB-1234"
                                    className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 placeholder:text-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* Model */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                    <Truck size={14} /> Model
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="model"
                                    value={formData.model}
                                    onChange={handleChange}
                                    placeholder="e.g. Tata Prima 4028.S"
                                    className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 placeholder:text-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* Type */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                    Type
                                </label>
                                <div className="relative">
                                    <select
                                        name="type"
                                        value={formData.type}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 appearance-none focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                    >
                                        <option value="Truck">Truck</option>
                                        <option value="Van">Van</option>
                                        <option value="Mini Truck">Mini Truck</option>
                                        <option value="Trailer">Trailer</option>
                                    </select>
                                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Max Load Capacity */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                    <Weight size={14} /> Max Load Capacity (kg)
                                </label>
                                <input
                                    required
                                    type="number"
                                    name="capacity_kg"
                                    value={formData.capacity_kg}
                                    onChange={handleChange}
                                    placeholder="e.g. 25000"
                                    className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 placeholder:text-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                />
                            </div>


                            {/* Initial Odometer */}
                            <div className="space-y-1.5 md:col-span-2">
                                <label className="text-sm font-semibold text-brown-700 flex items-center gap-1.5">
                                    <Gauge size={14} /> Initial Odometer (km)
                                </label>
                                <input
                                    required
                                    type="number"
                                    name="initialOdometer"
                                    value={formData.initialOdometer}
                                    onChange={handleChange}
                                    placeholder="e.g. 500"
                                    className="w-full px-4 py-2.5 bg-brown-50/50 border border-brown-200 rounded-xl text-brown-900 placeholder:text-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:border-transparent transition-all"
                                />
                            </div>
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
                                Save Vehicle
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default VehicleForm;
