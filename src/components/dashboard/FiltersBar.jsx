import React from 'react';
import { ChevronDown, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const SelectField = ({ label, value, onChange, options, id }) => (
    <div className="flex flex-col gap-1 min-w-[160px]">
        <label htmlFor={id} className="text-[11px] font-semibold uppercase tracking-widest text-brown-400">
            {label}
        </label>
        <div className="relative">
            <select
                id={id}
                value={value}
                onChange={e => onChange(e.target.value)}
                className="
          w-full appearance-none bg-white border border-brown-200 rounded-xl
          px-4 py-2.5 pr-9 text-sm font-medium text-brown-800
          focus:outline-none focus:ring-2 focus:ring-brown-300 focus:border-brown-400
          transition-all cursor-pointer hover:border-brown-400 hover:shadow-sm
        "
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            <ChevronDown
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-400 pointer-events-none"
            />
        </div>
    </div>
);

const VEHICLE_OPTIONS = [
    { value: 'ALL', label: 'All Types' },
    { value: 'Truck', label: '🚛 Truck' },
    { value: 'Van', label: '🚐 Van' },
];

const STATUS_OPTIONS = [
    { value: 'ALL', label: 'All Status' },
    { value: 'Ready', label: '🟢 Ready' },
    { value: 'Busy', label: '🟡 Busy' },
    { value: 'Maintenance', label: '🔴 Maintenance' },
];

const FiltersBar = ({ filters, onFilterChange }) => {
    const hasActiveFilters = filters.vehicleType !== 'ALL' || filters.status !== 'ALL';

    const handleReset = () => {
        onFilterChange({ vehicleType: 'ALL', status: 'ALL' });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white/80 backdrop-blur-sm border border-brown-100 rounded-2xl px-6 py-4 shadow-glass"
        >
            <div className="flex items-center justify-between flex-wrap gap-4">
                {/* Left: Icon + Label + Dropdowns */}
                <div className="flex items-center gap-5 flex-wrap">
                    <div className="flex items-center gap-2 text-brown-600">
                        <Filter size={16} />
                        <span className="text-sm font-semibold">Filters</span>
                    </div>
                    <div className="w-px h-8 bg-brown-100 hidden sm:block" />
                    <SelectField
                        id="filter-vehicle-type"
                        label="Vehicle Type"
                        value={filters.vehicleType}
                        onChange={val => onFilterChange({ ...filters, vehicleType: val })}
                        options={VEHICLE_OPTIONS}
                    />
                    <SelectField
                        id="filter-status"
                        label="Status"
                        value={filters.status}
                        onChange={val => onFilterChange({ ...filters, status: val })}
                        options={STATUS_OPTIONS}
                    />
                </div>

                {/* Right: Active indicator + Reset */}
                <div className="flex items-center gap-3">
                    {hasActiveFilters && (
                        <motion.span
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-xs bg-brown-100 text-brown-700 font-semibold px-3 py-1 rounded-full"
                        >
                            Filters active
                        </motion.span>
                    )}
                    <button
                        id="reset-filters-btn"
                        onClick={handleReset}
                        disabled={!hasActiveFilters}
                        className="
              text-xs font-semibold text-brown-500 hover:text-brown-800
              disabled:opacity-30 disabled:cursor-not-allowed
              px-3 py-1.5 rounded-lg hover:bg-brown-50 transition-all
            "
                    >
                        Reset
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default FiltersBar;
