import { useState, useEffect } from 'react';
import { Search, Filter, Layers, ArrowUpDown, Send, Info, AlertCircle, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function TripDispatcher() {
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    vehicle_id: '',
    driver_id: '',
    cargo_weight: '',
    origin: '',
    destination: '',
    fuel_cost: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [tripsRes, vehiclesRes, driversRes] = await Promise.all([
        fetch('/api/trips'),
        fetch('/api/vehicles'),
        fetch('/api/drivers')
      ]);
      
      const [tripsData, vehiclesData, driversData] = await Promise.all([
        tripsRes.json(),
        vehiclesRes.json(),
        driversRes.json()
      ]);
      
      setTrips(tripsData);
      setVehicles(vehiclesData.filter(v => v.status !== 'Busy' && v.status !== 'Maintenance'));
      setDrivers(driversData);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDispatch = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        setError(result.error);
        return;
      }
      
      setFormData({
        vehicle_id: '',
        driver_id: '',
        cargo_weight: '',
        origin: '',
        destination: '',
        fuel_cost: ''
      });
      fetchData();
    } catch (err) {
      setError("Failed to dispatch trip");
    }
  };

  return (
    <div className="min-h-screen bg-surface p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Trip Dispatcher</h1>
          <p className="text-sm text-gray-500">The "brain" of the operation</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap items-center gap-3 mb-6">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search bar ......"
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

        {/* Trips Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Trip</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Fleet Type</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Origin</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Destination</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  [...Array(2)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {[...Array(5)].map((_, j) => (
                        <td key={j} className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-full"></div></td>
                      ))}
                    </tr>
                  ))
                ) : trips.map((trip, idx) => (
                  <tr key={trip.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-500">{idx + 1}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{trip.vehicle_type}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{trip.origin}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{trip.destination}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        trip.status === 'On way' ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-600'
                      }`}>
                        {trip.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* New Trip Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <Plus className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">New Trip Form</h2>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-sm font-medium"
              >
                <AlertCircle className="w-5 h-5" />
                {error}
              </motion.div>
            )}

            <form onSubmit={handleDispatch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Select Vehicle:</label>
                  <select
                    required
                    value={formData.vehicle_id}
                    onChange={(e) => setFormData({ ...formData, vehicle_id: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  >
                    <option value="">Choose Vehicle</option>
                    {vehicles.map(v => (
                      <option key={v.id} value={v.id}>{v.plate} ({v.type} - {v.capacity})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Cargo Weight (kg):</label>
                  <input
                    required
                    type="number"
                    value={formData.cargo_weight}
                    onChange={(e) => setFormData({ ...formData, cargo_weight: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="e.g. 2000"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Select Driver:</label>
                <select
                  required
                  value={formData.driver_id}
                  onChange={(e) => setFormData({ ...formData, driver_id: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                >
                  <option value="">Choose Driver</option>
                  {drivers.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Origin Address:</label>
                  <input
                    required
                    type="text"
                    value={formData.origin}
                    onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="e.g. Mumbai"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Destination:</label>
                  <input
                    required
                    type="text"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="e.g. Pune"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Estimated Fuel Cost:</label>
                <input
                  required
                  type="number"
                  value={formData.fuel_cost}
                  onChange={(e) => setFormData({ ...formData, fuel_cost: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="e.g. 500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 text-white font-bold py-3 rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 mt-4"
              >
                <Send className="w-5 h-5" />
                Confirm & Dispatch Trip
              </button>
            </form>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-gray-900">What it’s for:</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                This is the “brain” of the operation. It’s where you actually set up deliveries and move goods from one place to another.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">How it Works:</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">Booking a Trip:</h3>
                  <p className="text-sm text-gray-500">
                    You pick a vehicle and a driver that are currently free and ready to go.
                  </p>
                  <p className="text-sm text-gray-500 mt-2 p-3 bg-rose-50 rounded-lg border border-rose-100 text-rose-600 italic">
                    "You enter how much the cargo weighs. If you try to put a 2,000kg load into a 1,000kg van, the system will block you and say, 'Too heavy!'"
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">Trip Progress:</h3>
                  <p className="text-sm text-gray-500">
                    You can track the status of the job as it moves through four stages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
