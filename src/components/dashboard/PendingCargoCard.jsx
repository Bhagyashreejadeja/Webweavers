import React from 'react';
import { motion } from 'framer-motion';
import { Package, MapPin, Clock, Building2, ArrowRight, AlertCircle } from 'lucide-react';

const PRIORITY_STYLES = {
    HIGH: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-l-red-400' },
    MEDIUM: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-l-amber-400' },
    LOW: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-l-emerald-400' },
};

const PendingCargoItem = ({ cargo, delay }) => {
    const style = PRIORITY_STYLES[cargo.priority] || PRIORITY_STYLES.MEDIUM;

    return (
        <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay }}
            className={`
        bg-white border border-brown-100 border-l-4 ${style.border}
        rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-card-hover
        transition-all cursor-default
      `}
        >
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Package size={15} className="text-brown-500 flex-shrink-0" />
                    <span className="font-semibold text-brown-900 text-sm">{cargo.name}</span>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>
                    {cargo.priority}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-brown-500">
                    <Building2 size={11} className="flex-shrink-0" />
                    <span className="truncate">{cargo.client}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-brown-500">
                    <MapPin size={11} className="flex-shrink-0" />
                    <span className="truncate">{cargo.destination}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-brown-500">
                    <Clock size={11} className="flex-shrink-0" />
                    <span>Due: {cargo.dueDate}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-brown-500">
                    <Package size={11} className="flex-shrink-0" />
                    <span>{cargo.weight}</span>
                </div>
            </div>
        </motion.div>
    );
};

const PendingCargoCard = ({ cargoList = [] }) => {
    const highPriority = cargoList.filter(c => c.priority === 'HIGH').length;

    return (
        <section className="bg-white border border-brown-100 rounded-2xl p-6 shadow-card flex flex-col gap-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                        <Package size={20} className="text-amber-600" />
                    </div>
                    <div>
                        <h2 className="font-bold text-brown-900 font-display text-base">Pending Cargo</h2>
                        <p className="text-xs text-brown-400">{cargoList.length} shipments awaiting dispatch</p>
                    </div>
                </div>
                <button
                    id="view-all-cargo-btn"
                    className="flex items-center gap-1 text-xs font-semibold text-brown-600 hover:text-brown-900 hover:bg-brown-50 px-3 py-1.5 rounded-lg transition-all"
                >
                    All cargo <ArrowRight size={13} />
                </button>
            </div>

            {/* High priority alert */}
            {highPriority > 0 && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"
                >
                    <AlertCircle size={14} className="text-red-500 flex-shrink-0" />
                    <span className="text-xs font-semibold text-red-600">
                        {highPriority} high-priority shipment{highPriority > 1 ? 's' : ''} need immediate attention
                    </span>
                </motion.div>
            )}

            {/* List */}
            <div className="flex flex-col gap-3 max-h-[420px] overflow-y-auto pr-1">
                {cargoList.length === 0 ? (
                    <div className="text-center py-8 text-brown-400">
                        <Package size={32} className="mx-auto mb-2 opacity-30" />
                        <p className="text-sm">No pending cargo</p>
                    </div>
                ) : (
                    cargoList.map((cargo, i) => (
                        <PendingCargoItem key={cargo.id} cargo={cargo} delay={i * 0.08} />
                    ))
                )}
            </div>
        </section>
    );
};

export default PendingCargoCard;
