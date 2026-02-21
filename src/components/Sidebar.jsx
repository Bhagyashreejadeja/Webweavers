import React from 'react';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Truck,
    Send,
    Users,
    Wrench,
    BarChart3,
    Settings,
    HelpCircle,
    ChevronRight,
    LogOut,
    ShieldAlert
} from 'lucide-react';

import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SidebarLink = ({ icon: Icon, label, path, active }) => (
    <motion.div
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.98 }}
    >
        <Link
            to={path}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group
                ${active
                    ? 'bg-brown-600 text-white shadow-lg shadow-brown-200'
                    : 'text-brown-500 hover:bg-brown-50 hover:text-brown-800'}`}
        >
            <div className="flex items-center gap-3">
                <Icon size={20} className={active ? 'text-white' : 'text-brown-400 group-hover:text-brown-600'} />
                <span className="text-sm font-semibold">{label}</span>
            </div>
            {active && <ChevronRight size={14} className="text-brown-200" />}
        </Link>
    </motion.div>
);


const Sidebar = () => {
    const location = useLocation();
    const { logout, user } = useAuth();
    const currentPath = location.pathname;

    const handleLogout = () => {
        logout();
    };

    const mainLinks = [
        { icon: LayoutDashboard, label: 'Real-time Stats', path: '/admin/dashboard' },
        { icon: ShieldAlert, label: 'Command Center', path: '/admin/command-center' },
        { icon: Truck, label: 'Registry', path: '/vehicles' },
        { icon: Users, label: 'Drivers', path: '/drivers' },
        { icon: Send, label: 'Dispatcher', path: '/trips' },
        { icon: Wrench, label: 'Maintenance', path: '/maintenance' },
        { icon: BarChart3, label: 'Reports', path: '/reports' },
    ];




    const bottomLinks = [
        { icon: Settings, label: 'Settings', path: '#' },
        { icon: HelpCircle, label: 'Help Support', path: '#' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-brown-100 flex flex-col z-40">
            {/* Logo Section */}
            <div className="p-6 border-b border-brown-50">
                <Link to="/admin/dashboard" className="flex items-center gap-3">
                    <img src="/assets/logo.png" alt="FleetDash" className="h-10 w-auto" />
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
                <p className="px-4 text-[10px] font-bold text-brown-300 uppercase tracking-[0.2em] mb-4">Main Menu</p>
                {mainLinks.map((link) => (
                    <SidebarLink
                        key={link.label}
                        {...link}
                        active={currentPath === link.path}
                    />
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="px-3 py-6 border-t border-brown-50 space-y-1">
                {bottomLinks.map((link) => (
                    <SidebarLink
                        key={link.label}
                        {...link}
                        active={currentPath === link.path}
                    />
                ))}

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-50 hover:text-red-600 transition-all mt-4 group"
                >
                    <LogOut size={20} />
                    <span className="text-sm font-semibold">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
