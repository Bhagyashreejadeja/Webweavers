import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Map, Activity, MessageSquare, AlertTriangle, Truck } from 'lucide-react';

const TacticalHud = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-emerald-400 font-mono p-6 relative overflow-hidden">
            {/* HUD Grid Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-emerald-500/30 pb-4 mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                        <Truck size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tighter uppercase italic text-white">TACTICAL HUD</h1>
                        <p className="text-[10px] text-emerald-500/70 font-bold uppercase tracking-widest">Driver Node #7721 — Operational</p>
                    </div>
                </div>
                <div className="flex items-center gap-6 text-right">
                    <div>
                        <p className="text-[10px] uppercase opacity-50">Signal</p>
                        <p className="text-sm font-bold">STABLE</p>
                    </div>
                    <div className="h-8 w-px bg-emerald-500/20" />
                    <div>
                        <p className="text-[10px] uppercase opacity-50">Auth Level</p>
                        <p className="text-sm font-bold">PILOT</p>
                    </div>
                </div>
            </div>

            {/* Main HUD Layout */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Mission Status */}
                <div className="space-y-6">
                    <section className="bg-slate-900/50 border border-emerald-500/20 rounded-2xl p-6 backdrop-blur-sm">
                        <h2 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Activity size={14} /> Mission Parameters
                        </h2>
                        <div className="space-y-4">
                            <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                                <p className="text-[10px] uppercase opacity-50 mb-1">Current Task</p>
                                <p className="text-lg font-bold text-white">Heavy Cargo Dispatch #882</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
                                    <p className="text-[10px] uppercase opacity-50 mb-1">Payload</p>
                                    <p className="text-sm font-bold text-white">12,400 KG</p>
                                </div>
                                <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
                                    <p className="text-[10px] uppercase opacity-50 mb-1">ETA</p>
                                    <p className="text-sm font-bold text-white">14:40 HRS</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-slate-900/50 border border-emerald-500/20 rounded-2xl p-6 backdrop-blur-sm">
                        <h2 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Shield size={14} /> Safety Guardrails
                        </h2>
                        <div className="space-y-2 text-[11px] leading-relaxed">
                            <p className="text-emerald-500/60">• Duty cycles monitored via Supabase secure node.</p>
                            <p className="text-emerald-500/60">• Speed limit: 80 KM/H (Automated Logging).</p>
                            <p className="text-emerald-500/60">• Compliance status: <span className="text-emerald-300 font-bold">VERIFIED</span>.</p>
                        </div>
                    </section>
                </div>

                {/* Middle Column: Map/Route (Visual Only) */}
                <div className="lg:col-span-1 bg-slate-900/50 border border-emerald-500/30 rounded-3xl p-4 relative min-h-[400px] flex items-center justify-center">
                    <Map size={64} className="opacity-10 animate-pulse text-emerald-400" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] mb-2 opacity-80">Telemetry Active</p>
                        <p className="text-[10px] leading-relaxed max-w-[200px] opacity-40 italic">
                            Real-time geospatial data streamed to Central Command via secure dispatcher bridge.
                        </p>
                    </div>
                    {/* Corner accents */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-emerald-500/50" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-emerald-500/50" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-emerald-500/50" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-emerald-500/50" />
                </div>

                {/* Right Column: Comms & Alerts */}
                <div className="space-y-6">
                    <section className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6 backdrop-blur-sm">
                        <h2 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2 text-red-400">
                            <AlertTriangle size={14} /> System Alerts
                        </h2>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg text-[11px]">
                                <span className="font-bold">LOW FUEL PROXIMITY</span>
                                <span className="opacity-50 font-bold">22 KM</span>
                            </div>
                        </div>
                    </section>

                    <section className="bg-slate-900/50 border border-emerald-500/20 rounded-2xl p-6 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                <MessageSquare size={14} /> Command Link
                            </h2>
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        </div>
                        <div className="space-y-4">
                            <div className="bg-slate-800/50 p-3 rounded-xl rounded-bl-none border border-white/5">
                                <p className="text-[10px] text-emerald-300 font-bold mb-1">LOGISTICS CENTER</p>
                                <p className="text-xs text-white leading-relaxed">Safety lock engaged for next route. Verify trailer coupling before departure.</p>
                            </div>
                            <div className="bg-emerald-500/10 p-3 rounded-xl rounded-br-none border border-emerald-500/20 ml-6">
                                <p className="text-[10px] text-emerald-400 font-bold mb-1 text-right">PILOT</p>
                                <p className="text-xs text-white leading-relaxed">Coupling confirmed. Proceeding to destination.</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Footer Status */}
            <div className="relative z-10 mt-8 flex items-center justify-between text-[10px] font-black uppercase tracking-widest opacity-40 border-t border-emerald-500/10 pt-6">
                <p>Uptime: 14h 22m 11s</p>
                <div className="flex gap-8">
                    <p>Enc Level: AES-256</p>
                    <p>Subsystem: v4.x-PRO</p>
                </div>
            </div>
        </div>
    );
};

export default TacticalHud;
