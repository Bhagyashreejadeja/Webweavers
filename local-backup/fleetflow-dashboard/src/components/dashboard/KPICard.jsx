import { motion } from 'motion/react';

export default function KPICard({ title, value, icon: Icon, subtext, trend, loading }) {
  if (loading) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-pulse">
        <div className="h-4 w-24 bg-gray-200 rounded mb-4" />
        <div className="h-8 w-16 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-32 bg-gray-200 rounded" />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{title}</span>
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
      
      <div className="flex flex-col">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900"
        >
          {value}
        </motion.span>
        
        <div className="flex items-center mt-2">
          <span className={`text-xs font-medium ${
            trend === 'up' ? 'text-emerald-600' : 
            trend === 'down' ? 'text-rose-600' : 
            'text-gray-500'
          }`}>
            {subtext}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
