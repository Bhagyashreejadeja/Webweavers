import { useState, useEffect } from 'react';
import { Search, Filter, Layers, ArrowUpDown, Plus, Trash2, Info } from 'lucide-react';
import { motion } from 'motion/react';
import VehicleForm from '../components/dashboard/VehicleForm';

export default function VehicleRegistry() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/vehicles?search=${search}`);
      const data = await response.json();
      setVehicles(data);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [search]);

  const handleAddVehicle = async (formData) => {
    try {
      const response = await fetch('/api/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setIsFormOpen(false);
        fetchVehicles();
      }
    } catch (error) {
      console.error("Error adding vehicle:", error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to remove this vehicle?")) {
      try {
        await fetch(`/api/vehicles/${id}`, { method: 'DELETE' });
        fetchVehicles();
      } catch (error) {
        console.error("Error deleting vehicle:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-surface p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Vehicle Registry</h1>
            <p className="text-sm text-gray-500">Asset Management & Digital Garage</p>
          </div>
          
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all"
          >
            <Plus className="w-5 h-5" />
            New Vehicle
          </button>
        </div>

        {/* Search and Filters Bar */}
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
            <Layers className="w-4 h-4" />
            Group by
          </button>
          
          <button className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-600 flex items-center gap-2 hover:bg-gray-100 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          
          <button className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-600 flex items-center gap-2 hover:bg-gray-100 transition-colors">
            <ArrowUpDown className="w-4 h-4" />
            Sort by...
          </button>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">NO</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Plate</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Model</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Type</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Capacity</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Odometer</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Status</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  [...Array(3)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {[...Array(8)].map((_, j) => (
                        <td key={j} className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-full"></div></td>
                      ))}
                    </tr>
                  ))
                ) : vehicles.length > 0 ? (
                  vehicles.map((vehicle, index) => (
                    <motion.tr
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key={vehicle.id}
                      className="hover:bg-gray-50/50 transition-colors group"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-500">{index + 1}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{vehicle.plate}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{vehicle.model}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{vehicle.type}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{vehicle.capacity}</td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">{vehicle.odometer.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          vehicle.status === 'Idle' ? 'bg-emerald-50 text-emerald-600' :
                          vehicle.status === 'Busy' ? 'bg-amber-50 text-amber-600' :
                          'bg-gray-50 text-gray-600'
                        }`}>
                          {vehicle.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleDelete(vehicle.id)}
                          className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="px-6 py-12 text-center text-gray-400 italic">No vehicles found in the registry.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/50 p-8 rounded-3xl border border-gray-100">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold text-gray-900">What it's for:</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              This is your digital garage. It’s the place where you add, view, change, or remove every vehicle your company owns.
            </p>
          </div>
          
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">The Details You Track:</h2>
            <ul className="space-y-4">
              <li>
                <span className="font-bold text-gray-800">Name/Model:</span>
                <p className="text-sm text-gray-500">The specific name/make of the vehicle.</p>
              </li>
              <li>
                <span className="font-bold text-gray-800">License Plate:</span>
                <p className="text-sm text-gray-500">The unique ID for each vehicle so you don’t mix them up.</p>
              </li>
              <li>
                <span className="font-bold text-gray-800">Max Load Capacity:</span>
                <p className="text-sm text-gray-500">How much weight the vehicle can safely carry (in kg or tons).</p>
              </li>
              <li>
                <span className="font-bold text-gray-800">Odometer:</span>
                <p className="text-sm text-gray-500">The current mileage on the vehicle’s dashboard.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <VehicleForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleAddVehicle}
      />
    </div>
  );
}
