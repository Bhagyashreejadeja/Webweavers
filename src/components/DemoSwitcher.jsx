import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Shield, ClipboardList, Settings, UserCheck, BarChart3, ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DemoSwitcher = () => {
    const { switchUser, user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const roles = [
        { id: 'FLEET_MANAGER', label: 'Fleet Manager', icon: Shield, color: 'text-indigo-600' },
        { id: 'LOGISTICS_HEAD', label: 'Logistics Head', icon: ClipboardList, color: 'text-blue-600' },
        { id: 'OPERATIONS_LEAD', label: 'Operations Lead', icon: Settings, color: 'text-emerald-600' },
        { id: 'SAFETY_OFFICER', label: 'Safety Officer', icon: UserCheck, color: 'text-amber-600' },
        { id: 'FINANCIAL_ANALYST', label: 'Financial Analyst', icon: BarChart3, color: 'text-rose-600' },
    ];

    const handleSwitch = async (roleId) => {
        setLoading(true);
        await switchUser(roleId);
        setLoading(false);
        setIsOpen(false);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="mb-4 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden w-64"
                    >
                        <div className="p-4 border-b border-slate-50 bg-slate-50/50">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Demo Role Switcher</h3>
                        </div>
                        <div className="p-2">
                            {roles.map((role) => (
                                <button
                                    key={role.id}
                                    onClick={() => handleSwitch(role.id)}
                                    disabled={loading || user?.role === role.id}
                                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed group`}
                                >
                                    <div className={`p-2 rounded-lg bg-slate-50 group-hover:bg-white border border-slate-100 shadow-sm transition-all ${role.color}`}>
                                        <role.icon size={16} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-slate-700">{role.label}</span>
                                        <span className="text-[9px] font-medium text-slate-400">Switch to profile</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-5 py-3.5 rounded-full shadow-2xl transition-all active:scale-95 border-2 ${isOpen ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-900'
                    }`}
            >
                <UserPlus size={18} className={isOpen ? 'text-indigo-400' : 'text-indigo-600'} />
                <span className="text-xs font-black uppercase tracking-widest">Switch User</span>
                {isOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </button>
        </div>
    );
};

export default DemoSwitcher;
