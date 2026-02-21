import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, Mail, Lock, AlertCircle, Loader2, ShieldCheck, Truck, LayoutDashboard } from 'lucide-react';
import { supabase } from '../services/supabaseClient';

const loginSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters')
});

const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(loginSchema)
    });

    const onSubmit = async (data) => {
        setLoading(true);
        setError('');

        try {
            const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                email: data.email,
                password: data.password
            });

            if (authError) throw authError;

            // Query profiles for RBAC
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', authData.user.id)
                .single();

            if (profileError) throw profileError;

            // Role-Based Routing
            switch (profile.role) {
                case 'Driver':
                    navigate('/tactical-hud');
                    break;
                case 'Manager':
                    navigate('/admin/dashboard');
                    break;
                case 'Dispatcher':
                    navigate('/trips');
                    break;
                default:
                    navigate('/');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(err.message || 'Authentication failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden relative z-10"
            >
                {/* Branding Header */}
                <div className="bg-indigo-600 px-8 py-10 text-center relative overflow-hidden text-white">
                    <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-shimmer" />
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-xl">
                            <ShieldCheck size={32} strokeWidth={2.5} />
                        </div>
                    </div>
                    <h1 className="text-2xl font-black tracking-tight font-display italic">FLEETDASH PRO</h1>
                    <p className="text-indigo-100 text-xs font-bold uppercase tracking-[0.2em] mt-1 opacity-80">The Secure Gateway</p>
                </div>

                <div className="p-8 pb-10">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Error Alert */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-600"
                                >
                                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                                    <p className="text-xs font-semibold leading-relaxed">{error}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="space-y-4">
                            {/* Email Field */}
                            <div className="space-y-2">
                                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
                                    <Mail size={12} /> Work Identity
                                </label>
                                <div className="relative group">
                                    <input
                                        {...register('email')}
                                        type="email"
                                        placeholder="admin@fleetdash.pro"
                                        className={`w-full pl-4 pr-4 py-3.5 bg-slate-50 border-2 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-4 transition-all
                                            ${errors.email ? 'border-red-200 focus:border-red-400 focus:ring-red-50' : 'border-slate-100 focus:border-indigo-400 focus:ring-indigo-50 group-hover:border-slate-200'}`}
                                    />
                                    {errors.email && (
                                        <p className="text-[10px] font-bold text-red-500 mt-1.5 ml-1">{errors.email.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
                                    <Lock size={12} /> Secure Key
                                </label>
                                <div className="relative group">
                                    <input
                                        {...register('password')}
                                        type="password"
                                        placeholder="••••••••"
                                        className={`w-full pl-4 pr-4 py-3.5 bg-slate-50 border-2 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-4 transition-all
                                            ${errors.password ? 'border-red-200 focus:border-red-400 focus:ring-red-50' : 'border-slate-100 focus:border-indigo-400 focus:ring-indigo-50 group-hover:border-slate-200'}`}
                                    />
                                    {errors.password && (
                                        <p className="text-[10px] font-bold text-red-500 mt-1.5 ml-1">{errors.password.message}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-1">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                                <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700 transition-colors">Keep me signed in</span>
                            </label>
                            <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">Forgot Key?</button>
                        </div>

                        <button
                            disabled={loading}
                            type="submit"
                            className={`w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3
                                ${loading ? 'opacity-80 cursor-wait' : ''}`}
                        >
                            {loading ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <LogIn size={18} />
                            )}
                            {loading ? 'Authenticating...' : 'Enter System'}
                        </button>
                    </form>

                    {/* Support Info */}
                    <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4 justify-center">
                        <div className="flex items-center gap-1.5 text-slate-400">
                            <Truck size={14} />
                            <span className="text-[9px] font-bold uppercase tracking-tighter">Drivers</span>
                        </div>
                        <div className="w-1 h-1 bg-slate-200 rounded-full" />
                        <div className="flex items-center gap-1.5 text-slate-400">
                            <LayoutDashboard size={14} />
                            <span className="text-[9px] font-bold uppercase tracking-tighter">Managers</span>
                        </div>
                        <div className="w-1 h-1 bg-slate-200 rounded-full" />
                        <div className="flex items-center gap-1.5 text-slate-400">
                            <LogIn size={14} />
                            <span className="text-[9px] font-bold uppercase tracking-tighter">Dispatch</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Version Tag */}
            <p className="absolute bottom-4 text-[10px] font-black text-slate-600 uppercase tracking-widest opacity-40">FleetDash Pro v2.4.0 — Secure Gateway Node 0x47</p>
        </div>
    );
};

export default Login;
