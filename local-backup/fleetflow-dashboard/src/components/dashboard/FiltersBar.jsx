import { Filter } from 'lucide-react';

export default function FiltersBar({ filters, setFilters }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-50 rounded-lg">
          <Filter className="w-4 h-4 text-gray-500" />
        </div>
        <h3 className="font-semibold text-gray-700">Fleet Filters</h3>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400 ml-1">Vehicle Type</label>
            <select
              value={filters.vehicleType}
              onChange={(e) => setFilters({ ...filters, vehicleType: e.target.value })}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
            >
              <option value="ALL">All Vehicles</option>
              <option value="Truck">Trucks</option>
              <option value="Van">Vans</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400 ml-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
            >
              <option value="ALL">All Status</option>
              <option value="Ready">Ready</option>
              <option value="Busy">Busy</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
