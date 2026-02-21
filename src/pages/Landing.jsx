import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_center,_#5A2E2E_0%,_#3B1F1F_100%)] flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Texture/Ambient Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px]" />
                <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            </div>

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-8 relative z-10 text-center"
            >
                {/* Logo with Glow Effect */}
                <div className="relative group">
                    <motion.div
                        animate={{
                            boxShadow: ["0 0 20px rgba(180, 140, 80, 0.2)", "0 0 50px rgba(180, 140, 80, 0.4)", "0 0 20px rgba(180, 140, 80, 0.2)"]
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="rounded-[3rem] p-4 bg-white/5 backdrop-blur-sm border border-white/10"
                    >
                        <img
                            src="/assets/logo.png"
                            alt="WebWeavers FleetDash Enterprise"
                            className="w-full max-w-[480px] h-auto drop-shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
                        />
                    </motion.div>
                </div>

                {/* Tagline */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="space-y-6"
                >
                    <h2 className="text-[#F5E6CA] text-xl md:text-2xl font-display font-medium tracking-[0.2em] uppercase italic opacity-90">
                        Smart Fleet Management. Simplified.
                    </h2>

                    {/* CTA Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/admin/dashboard')}
                        className="mt-8 px-10 py-4 bg-[#C59D5F] text-[#3B1F1F] rounded-full font-black text-xs uppercase tracking-[0.25em] flex items-center gap-3 shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:bg-[#D4B37D] transition-all group"
                    >
                        Enter Enterprise System
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Bottom Credits */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-10 text-[#F5E6CA] text-[10px] uppercase tracking-[0.4em] font-bold"
            >
                Secure Portal Node 0.84.11
            </motion.div>
        </div>
    );
};

export default Landing;
