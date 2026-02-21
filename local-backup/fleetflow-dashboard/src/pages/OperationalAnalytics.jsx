import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { TrendingUp, Fuel, BarChart3, Info, Download, FileText, Table as TableIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function OperationalAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/analytics');
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-surface p-8 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-full" />
          <p className="text-gray-400 font-medium">Calculating big picture...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Operational Analytics</h1>
            <p className="text-sm text-gray-500">Big picture reports & financial insights</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 flex items-center gap-2 hover:bg-gray-50 transition-all">
              <Download className="w-4 h-4" />
              Excel
            </button>
            <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
              <FileText className="w-4 h-4" />
              PDF Report
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-4">
              <Fuel className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Fuel Cost</span>
            <h2 className="text-2xl font-black text-gray-900">{data.kpis.totalFuelCost}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Fleet ROI</span>
            <h2 className="text-2xl font-black text-emerald-600">{data.kpis.fleetRoi}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4">
              <BarChart3 className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Utilization Rate</span>
            <h2 className="text-2xl font-black text-gray-900">{data.kpis.utilizationRate}</h2>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-6 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Fuel Efficiency Trend (km/L)
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.efficiencyTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="efficiency" stroke="#8b5e3c" strokeWidth={3} dot={{ r: 4, fill: '#8b5e3c' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-rose-500" />
              Top 5 Costliest Vehicles
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.costliestVehicles}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="plate" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="total_cost" fill="#f43f5e" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Financial Summary Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-12">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <TableIcon className="w-4 h-4 text-emerald-500" />
              Financial Summary of Month
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Month</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Revenue</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Fuel Cost</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Maintenance</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Net Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.financialSummary.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-4 text-sm font-bold text-gray-900">{row.month}</td>
                    <td className="px-8 py-4 text-sm font-mono text-gray-600">Rs. {row.revenue}L</td>
                    <td className="px-8 py-4 text-sm font-mono text-rose-600">Rs. {row.fuel}L</td>
                    <td className="px-8 py-4 text-sm font-mono text-amber-600">Rs. {row.maintenance}L</td>
                    <td className="px-8 py-4 text-sm font-mono font-bold text-emerald-600">Rs. {row.profit}L</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Description Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white/50 p-10 rounded-[40px] border border-gray-100">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Info className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold text-gray-900">What it’s for:</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              This is the “big picture” page. It turns all your data into easy-to-read charts and reports so you can make smarter business decisions.
            </p>
          </div>
          
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">What You’ll See:</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center shrink-0 text-rose-500">
                  <Fuel className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Fuel Efficiency:</h4>
                  <p className="text-sm text-gray-500">It tells you which vehicles are “gas guzzlers” and which ones are saving you money by calculating how far they go on every liter of fuel.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0 text-emerald-500">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Vehicle Value (ROI):</h4>
                  <p className="text-sm text-gray-500">It calculates if a vehicle is actually making you money. It compares the revenue the vehicle brings in against what you spend on its fuel and repairs.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center shrink-0 text-amber-500">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Dead Stock Alerts:</h4>
                  <p className="text-sm text-gray-500">It highlights vehicles that are just sitting idle and not being used, so you can decide if you should sell them or assign them more work.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
