import React from 'react';
import { motion } from 'framer-motion';
import {
    Truck, Gauge, Clock, MapPin, ArrowRight
} from 'lucide-react';

const STATUS_STYLES = {
    Ready: { dot: 'bg-emerald-400', badge: 'bg-emerald-50 text-emerald-700' },
    Busy: { dot: 'bg-amber-400', badge: 'bg-amber-50  text-amber-700' },
    Maintenance: { dot: 'bg-red-400', badge: 'bg-red-50    text-red-600' },
};

const FleetCard = ({ vehicle, delay }) => {
    const style = STATUS_STYLES[vehicle.status] || STATUS_STYLES.Ready;

    return (
        <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay }}
            whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(184,124,81,0.14)' }}
            className="bg-white border border-brown-100 rounded-2xl p-5 flex flex-col gap-4 shadow-card cursor-default transition-all"
        >
            {/* Row 1: Icon + Name + Status */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brown-50 rounded-xl flex items-center justify-center">
                        <Truck size={20} className="text-brown-600" />
                    </div>
                    <div>
                        <p className="font-semibold text-brown-900 text-sm leading-tight">{vehicle.name}</p>
                        <p className="text-xs text-brown-400">{vehicle.plate}</p>
                    </div>
                </div>
                <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${style.badge}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${style.dot} inline-block`} />
                    {vehicle.status}
                </span>
            </div>

            {/* Row 2: Stats */}
            <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-1 text-[10px] text-brown-400 uppercase tracking-wide font-semibold">
                        <Gauge size={10} /> Util.
                    </span>
                    <span className="text-sm font-bold text-brown-900">{vehicle.utilization}%</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-1 text-[10px] text-brown-400 uppercase tracking-wide font-semibold">
                        <Clock size={10} /> Hours
                    </span>
                    <span className="text-sm font-bold text-brown-900">{vehicle.hours}h</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-1 text-[10px] text-brown-400 uppercase tracking-wide font-semibold">
                        <MapPin size={10} /> Route
                    </span>
                    <span className="text-sm font-bold text-brown-900 truncate">{vehicle.route || '—'}</span>
                </div>
            </div>

            {/* Utilization bar */}
            <div>
                <div className="flex justify-between text-[10px] text-brown-400 mb-1">
                    <span>Utilization</span>
                    <span>{vehicle.utilization}%</span>
                </div>
                <div className="progress-bar">
                    <motion.div
                        className="progress-fill"
                        style={{
                            background:
                                vehicle.utilization >= 75
                                    ? '#10b981'
                                    : vehicle.utilization >= 50
                                        ? '#f59e0b'
                                        : '#ef4444',
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${vehicle.utilization}%` }}
                        transition={{ duration: 0.9, delay: delay + 0.2 }}
                    />
                </div>
            </div>
        </motion.div>
    );
};

const FleetSummaryGrid = ({ vehicles = [] }) => {
    if (vehicles.length === 0) {
        return (
            <div className="text-center py-16 text-brown-400">
                <Truck size={40} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm font-medium">No vehicles match the selected filters</p>
            </div>
        );
    }

    return (
        <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-brown-900 font-display flex items-center gap-2">
                    <Truck size={18} className="text-brown-500" />
                    Fleet Overview
                    <span className="text-sm font-semibold text-brown-400 bg-brown-50 px-2 py-0.5 rounded-full">
                        {vehicles.length} vehicles
                    </span>
                </h2>
                <button
                    id="view-all-fleet-btn"
                    className="flex items-center gap-1 text-xs font-semibold text-brown-600 hover:text-brown-900 hover:bg-brown-50 px-3 py-1.5 rounded-lg transition-all"
                >
                    View all <ArrowRight size={13} />
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {vehicles.map((v, i) => (
                    <FleetCard key={v.id} vehicle={v} delay={i * 0.07} />
                ))}
            </div>
        </section>
    );
};

export default FleetSummaryGrid;
