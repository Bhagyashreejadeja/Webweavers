import { useState, useEffect } from 'react';
import { Search, Filter, Layers, ArrowUpDown, Plus, Info, Wallet, X, Receipt } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ExpenseLogging() {
  const [expenses, setExpenses] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [search, setSearch] = useState('');

  const [formData, setFormData] = useState({
    trip_id: '',
    fuel_cost: '',
    misc_cost: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [expensesRes, tripsRes] = await Promise.all([
        fetch('/api/expenses'),
        fetch('/api/trips')
      ]);
      const expensesData = await expensesRes.json();
      const tripsData = await tripsRes.json();
      setExpenses(expensesData);
      setTrips(tripsData);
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
      const response = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setIsFormOpen(false);
        setFormData({ trip_id: '', fuel_cost: '', misc_cost: '' });
        fetchData();
      }
    } catch (err) {
      console.error("Error logging expense:", err);
    }
  };

  return (
    <div className="min-h-screen bg-surface p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Expense & Fuel Logging</h1>
            <p className="text-sm text-gray-500">The digital "wallet" for your fleet</p>
          </div>
          
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all"
          >
            <Plus className="w-5 h-5" />
            Add an Expense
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

        {/* Expenses Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Trip ID</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Driver</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Distance</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Fuel Expense</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Misc. Expense</th>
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
                ) : expenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-500">{expense.trip_id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{expense.driver_name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">1000 km</td> {/* Mocked distance */}
                    <td className="px-6 py-4 text-sm font-mono text-gray-600">{expense.fuel_cost.toLocaleString()}k</td>
                    <td className="px-6 py-4 text-sm font-mono text-gray-600">{expense.misc_cost.toLocaleString()}k</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        expense.status === 'Done' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-50 text-gray-600'
                      }`}>
                        {expense.status}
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
              This is the digital “wallet” for your fleet. It tracks exactly how much money is being spent to keep your vehicles moving.
            </p>
          </div>
          
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">How it Works:</h2>
            <ul className="space-y-4">
              <li>
                <span className="font-bold text-gray-800">Fuel Tracking:</span>
                <p className="text-sm text-gray-500">Every time a driver fills up the tank, you record how many liters they bought and how much it cost.</p>
              </li>
              <li>
                <span className="font-bold text-gray-800">Cost per Vehicle:</span>
                <p className="text-sm text-gray-500">The system automatically connects these receipts to the specific vehicle used.</p>
              </li>
              <li>
                <span className="font-bold text-gray-800">The Math:</span>
                <p className="text-sm text-gray-500">It adds up the fuel costs and the repair bills to show you the “Total Cost” for each vehicle. This helps you see if a specific truck is becoming too expensive to keep.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* New Expense Modal */}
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
                <h2 className="text-xl font-bold text-gray-900">New Expense</h2>
                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Trip ID:</label>
                  <select
                    required
                    value={formData.trip_id}
                    onChange={(e) => setFormData({ ...formData, trip_id: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  >
                    <option value="">Select Trip</option>
                    {trips.map(t => (
                      <option key={t.id} value={t.id}>Trip #{t.id} - {t.driver_name} ({t.origin} to {t.destination})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Fuel Cost (k):</label>
                  <input
                    required
                    type="number"
                    value={formData.fuel_cost}
                    onChange={(e) => setFormData({ ...formData, fuel_cost: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="e.g. 19"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Misc Expense (k):</label>
                  <input
                    required
                    type="number"
                    value={formData.misc_cost}
                    onChange={(e) => setFormData({ ...formData, misc_cost: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="e.g. 3"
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
