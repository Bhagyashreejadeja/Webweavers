import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Truck, Bell, User, ChevronDown, Menu, X, LogOut, Settings } from 'lucide-react';

const USERS = [
    { id: 1, name: 'Rahul Sharma', role: 'Fleet Manager', avatar: 'RS' },
    { id: 2, name: 'Priya Mehta', role: 'Logistics Head', avatar: 'PM' },
    { id: 3, name: 'Arjun Verma', role: 'Operations Lead', avatar: 'AV' },
];

const Header = ({ notificationCount = 3 }) => {
    const [activeUser, setActiveUser] = useState(USERS[0]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brown-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 gap-4">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 flex-shrink-0"
                    >
                        <div className="w-9 h-9 bg-brown-600 rounded-xl flex items-center justify-center shadow-md">
                            <Truck size={18} className="text-white" />
                        </div>
                        <div className="hidden sm:flex flex-col leading-tight">
                            <span className="font-bold text-brown-900 text-base font-display tracking-tight">FleetDash</span>
                            <span className="text-[10px] text-brown-400 font-medium uppercase tracking-widest">Pro</span>
                        </div>
                    </motion.div>

                    {/* Nav Links (hidden on mobile) */}
                    <nav className="hidden md:flex items-center gap-1">
                        {['Dashboard', 'Fleet', 'Routes', 'Reports'].map((item, i) => (
                            <button
                                key={item}
                                id={`nav-${item.toLowerCase()}`}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                  ${i === 0
                                        ? 'bg-brown-100 text-brown-800 font-semibold'
                                        : 'text-brown-500 hover:bg-brown-50 hover:text-brown-800'
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </nav>

                    {/* Right side */}
                    <div className="flex items-center gap-2">
                        {/* Notification Bell */}
                        <motion.button
                            id="notification-bell"
                            whileTap={{ scale: 0.9 }}
                            className="relative w-10 h-10 rounded-xl hover:bg-brown-50 flex items-center justify-center transition-all"
                        >
                            <Bell size={18} className="text-brown-600" />
                            {notificationCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white font-bold flex items-center justify-center leading-none">
                                    {notificationCount}
                                </span>
                            )}
                        </motion.button>

                        {/* User Dropdown */}
                        <div className="relative">
                            <button
                                id="user-menu-btn"
                                onClick={() => setDropdownOpen(p => !p)}
                                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-brown-50 transition-all"
                            >
                                <div className="w-8 h-8 bg-brown-600 rounded-lg flex items-center justify-center">
                                    <span className="text-xs font-bold text-white">{activeUser.avatar}</span>
                                </div>
                                <div className="hidden sm:flex flex-col items-start leading-tight">
                                    <span className="text-xs font-semibold text-brown-900">{activeUser.name}</span>
                                    <span className="text-[10px] text-brown-400">{activeUser.role}</span>
                                </div>
                                <ChevronDown size={14} className={`text-brown-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {dropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                                    className="absolute right-0 top-12 w-56 bg-white border border-brown-100 rounded-2xl shadow-card-hover overflow-hidden z-50"
                                >
                                    {/* Switch user */}
                                    <div className="px-4 py-2 border-b border-brown-50">
                                        <p className="text-[10px] uppercase tracking-widest font-semibold text-brown-400 mb-2">Switch User</p>
                                        {USERS.map(u => (
                                            <button
                                                key={u.id}
                                                id={`switch-user-${u.id}`}
                                                onClick={() => { setActiveUser(u); setDropdownOpen(false); }}
                                                className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-xl text-sm transition-all
                          ${activeUser.id === u.id
                                                        ? 'bg-brown-100 text-brown-900 font-semibold'
                                                        : 'text-brown-700 hover:bg-brown-50'
                                                    }`}
                                            >
                                                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold
                          ${activeUser.id === u.id ? 'bg-brown-600 text-white' : 'bg-brown-100 text-brown-600'}`}>
                                                    {u.avatar}
                                                </div>
                                                <div className="flex flex-col items-start leading-tight">
                                                    <span>{u.name}</span>
                                                    <span className="text-[10px] text-brown-400">{u.role}</span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    {/* Actions */}
                                    <div className="px-4 py-2">
                                        <button id="settings-btn" className="w-full flex items-center gap-2 px-2 py-2 rounded-xl text-sm text-brown-600 hover:bg-brown-50 transition-all">
                                            <Settings size={14} /> Settings
                                        </button>
                                        <button id="logout-btn" className="w-full flex items-center gap-2 px-2 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all">
                                            <LogOut size={14} /> Sign out
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Mobile burger */}
                        <button
                            id="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(p => !p)}
                            className="md:hidden w-10 h-10 rounded-xl hover:bg-brown-50 flex items-center justify-center"
                        >
                            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {mobileMenuOpen && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="md:hidden border-t border-brown-100 py-3 flex flex-col gap-1"
                    >
                        {['Dashboard', 'Fleet', 'Routes', 'Reports'].map((item, i) => (
                            <button
                                key={item}
                                className={`px-4 py-2 rounded-xl text-sm font-medium text-left transition-all
                  ${i === 0 ? 'bg-brown-100 text-brown-800 font-semibold' : 'text-brown-500 hover:bg-brown-50'}`}
                            >
                                {item}
                            </button>
                        ))}
                    </motion.nav>
                )}
            </div>
        </header>
    );
};

export default Header;
