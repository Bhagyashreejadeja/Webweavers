import { useState, useEffect } from 'react';
  import { Search, Filter, Layers, ArrowUpDown, Plus, Info, Wrench, X } from 'lucide-react';
  import { motion, AnimatePresence } from 'motion/react';
  
  export default function MaintenanceLogs() {
    const [logs, setLogs] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [search, setSearch] = useState('');
  
    const [formData, setFormData] = useState({
      vehicle_id: '',
      issue: '',
      date: new Date().toISOString().split('T')[0]
    });
  
    const fetchData = async () => {
      setLoading(true);
      try {
        const [logsRes, vehiclesRes] = await Promise.all([
          fetch('/api/maintenance'),
          fetch('/api/vehicles')
        ]);
        const logsData = await logsRes.json();
        const vehiclesData = await vehiclesRes.json();
        setLogs(logsData);
        setVehicles(vehiclesData.filter(v => v.status !== 'Maintenance'));
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchData();
    }, []);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const response = await fetch('/api/maintenance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (response.ok) {
          setIsFormOpen(false);
          setFormData({ vehicle_id: '', issue: '', date: new Date().toISOString().split('T')[0] });
          fetchData();
        }
      } catch (err) {
        console.error("Error creating log:", err);
      }
    };
  
    return (
      <div className="min-h-screen bg-surface p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Maintenance & Service Logs</h1>
              <p className="text-sm text-gray-500">Keep your fleet healthy and operational</p>
            </div>
            
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all"
            >
              <Plus className="w-5 h-5" />
              Create New Service
            </button>
          </div>
  
          {/* Search and Filters */}
          <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap items-center gap-3 mb-6">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search bar ......"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/10"
              />
            </div>
            <button className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-600 flex items-center gap-2 hover:bg-gray-100 transition-colors">
              <Layers className="w-4 h-4" /> Group by
            </button>
            <button className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-600 flex items-center gap-2 hover:bg-gray-100 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-600 flex items-center gap-2 hover:bg-gray-100 transition-colors">
              <ArrowUpDown className="w-4 h-4" /> Sort by...
            </button>
          </div>
  
          {/* Logs Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-gray-100">
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Log ID</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Vehicle</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Issue/Service</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Date</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Cost</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading ? (
                    [...Array(3)].map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        {[...Array(6)].map((_, j) => (
                          <td key={j} className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-full"></div></td>
                        ))}
                      </tr>
                    ))
                  ) : logs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-500">{log.id}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{log.vehicle_plate}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{log.issue}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{log.date}</td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">{log.cost}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          log.status === 'New' ? 'bg-rose-50 text-rose-600' : 'bg-gray-50 text-gray-600'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
  
          {/* Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/50 p-8 rounded-3xl border border-gray-100">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-gray-900">What it’s for:</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                This is where you keep your vehicles healthy. It tracks every time a vehicle goes in for a check-up or a repair.
              </p>
            </div>
            
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">How it Works:</h2>
              <ul className="space-y-4">
                <li>
                  <span className="font-bold text-gray-800">Logging a Repair:</span>
                  <p className="text-sm text-gray-500">When a vehicle needs work (like an oil change or new tires), you create a log entry here.</p>
                </li>
                <li>
                  <span className="font-bold text-gray-800">The “Auto-Hide” Rule:</span>
                  <p className="text-sm text-gray-500">As soon as you add a vehicle to a maintenance log, the system automatically marks it as “In Shop.”</p>
                </li>
                <li>
                  <span className="font-bold text-gray-800">The Benefit:</span>
                  <p className="text-sm text-gray-500">While a vehicle is “In Shop,” the Dispatcher cannot see it or pick it for a new Trip. This prevents you from accidentally sending a broken truck out on a delivery.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
  
        {/* New Service Modal */}
        <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
              >
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-surface">
                  <h2 className="text-xl font-bold text-gray-900">New Service</h2>
                  <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
  
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Vehicle Name:</label>
                    <select
                      required
                      value={formData.vehicle_id}
                      onChange={(e) => setFormData({ ...formData, vehicle_id: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    >
                      <option value="">Select Vehicle</option>
                      {vehicles.map(v => (
                        <option key={v.id} value={v.id}>{v.plate} ({v.model})</option>
                      ))}
                    </select>
                  </div>
  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Issue/Service:</label>
                    <input
                      required
                      type="text"
                      value={formData.issue}
                      onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="e.g. Engine Issue"
                    />
                  </div>
  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Date:</label>
                    <input
                      required
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                  </div>
  
                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-primary text-white font-bold py-2 rounded-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
                    >
                      Create
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="flex-1 bg-white border border-gray-200 text-gray-600 font-bold py-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }
  
