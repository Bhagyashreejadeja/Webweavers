import { motion } from 'motion/react';

export default function UtilizationCard({ rate, loading }) {
  const getColor = (val) => {
    if (val > 75) return 'bg-emerald-500';
    if (val > 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getTextColor = (val) => {
    if (val > 75) return 'text-emerald-600';
    if (val > 50) return 'text-amber-600';
    return 'text-rose-600';
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-pulse col-span-2">
        <div className="h-4 w-32 bg-gray-200 rounded mb-6" />
        <div className="h-4 w-full bg-gray-100 rounded-full" />
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 col-span-2">
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Utilization Rate</span>
        <span className={`text-2xl font-bold ${getTextColor(rate)}`}>{rate}%</span>
      </div>

      <div className="relative h-4 w-full bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${rate}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`absolute top-0 left-0 h-full ${getColor(rate)} rounded-full`}
        />
      </div>
      
      <div className="flex justify-between mt-3">
        <span className="text-[10px] text-gray-400 font-medium">0%</span>
        <span className="text-[10px] text-gray-400 font-medium">50%</span>
        <span className="text-[10px] text-gray-400 font-medium">100%</span>
      </div>
    </div>
  );
}
