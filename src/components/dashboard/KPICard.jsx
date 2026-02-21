import React from 'react';
import { motion } from 'framer-motion';
import {
    Truck, Bell, Activity, Package,
    TrendingUp, TrendingDown, Minus
} from 'lucide-react';

const ICON_MAP = {
    truck: { Icon: Truck, bg: 'bg-brown-100', icon: 'text-brown-600' },
    bell: { Icon: Bell, bg: 'bg-amber-100', icon: 'text-amber-600' },
    activity: { Icon: Activity, bg: 'bg-emerald-100', icon: 'text-emerald-600' },
    package: { Icon: Package, bg: 'bg-sky-100', icon: 'text-sky-600' },
};

const TrendBadge = ({ trend }) => {
    if (!trend) return null;
    const isUp = trend > 0;
    const isZero = trend === 0;
    return (
        <span
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full
        ${isZero
                    ? 'bg-gray-100 text-gray-500'
                    : isUp
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-red-50 text-red-500'}`}
        >
            {isZero
                ? <Minus size={11} />
                : isUp
                    ? <TrendingUp size={11} />
                    : <TrendingDown size={11} />}
            {isZero ? 'No change' : `${isUp ? '+' : ''}${trend}% today`}
        </span>
    );
};

const UtilizationRing = ({ value = 0 }) => {
    const radius = 32;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (value / 100) * circ;
    const color = value >= 75 ? '#10b981' : value >= 50 ? '#f59e0b' : '#ef4444';

    return (
        <div className="flex flex-col items-center gap-1">
            <svg width="84" height="84" viewBox="0 0 84 84" className="circular-progress">
                <circle cx="42" cy="42" r={radius} stroke="#f5e9dc" strokeWidth="8" fill="none" />
                <motion.circle
                    cx="42" cy="42" r={radius}
                    stroke={color}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    initial={{ strokeDashoffset: circ }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                />
            </svg>
            <span className="text-xs font-medium" style={{ color }}>{value}%</span>
        </div>
    );
};

const CountUp = ({ target = 0, suffix = '' }) => {
    const [display, setDisplay] = React.useState(0);

    React.useEffect(() => {
        let start = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) { setDisplay(target); clearInterval(timer); }
            else setDisplay(start);
        }, 20);
        return () => clearInterval(timer);
    }, [target]);

    return <span>{display}{suffix}</span>;
};

const KPICard = ({ title, value, suffix = '', icon = 'truck', trend, subtext, isUtilization = false, delay = 0 }) => {
    const { Icon, bg, icon: iconColor } = ICON_MAP[icon] || ICON_MAP.truck;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -4, boxShadow: '0 8px 32px 0 rgba(184,124,81,0.18)' }}
            className="bg-white rounded-2xl p-6 shadow-card border border-brown-100 flex flex-col gap-4 cursor-default"
        >
            {/* Header */}
            <div className="flex items-start justify-between">
                <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center`}>
                    <Icon size={22} className={iconColor} />
                </div>
                <TrendBadge trend={trend} />
            </div>

            {/* Body */}
            <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-widest text-brown-400">
                        {title}
                    </span>
                    {!isUtilization && (
                        <span className="text-4xl font-bold text-brown-900 font-display leading-none">
                            <CountUp target={Number(value)} suffix={suffix} />
                        </span>
                    )}
                    {subtext && (
                        <span className="text-xs text-brown-400 mt-1">{subtext}</span>
                    )}
                </div>
                {isUtilization && <UtilizationRing value={Number(value)} />}
            </div>
        </motion.div>
    );
};

export default KPICard;
