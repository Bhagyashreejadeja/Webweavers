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
    LogOut
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';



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
    const navigate = useNavigate();
    const currentPath = location.pathname;

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };



    const mainLinks = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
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
            <div className="p-6 flex items-center gap-3 border-b border-brown-50">
                <div className="w-10 h-10 bg-brown-600 rounded-xl flex items-center justify-center shadow-md">
                    <Truck size={20} className="text-white" />
                </div>
                <div className="flex flex-col leading-tight">
                    <span className="font-bold text-brown-900 text-lg font-display tracking-tight">FleetDash</span>
                    <span className="text-[10px] text-brown-400 font-bold uppercase tracking-widest">Enterprise</span>
                </div>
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
