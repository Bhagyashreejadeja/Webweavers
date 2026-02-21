import { useState, useEffect } from 'react';
import { Truck, AlertTriangle, BarChart3, Package, LayoutDashboard } from 'lucide-react';
import KPICard from '../components/dashboard/KPICard';
import FiltersBar from '../components/dashboard/FiltersBar';
import UtilizationCard from '../components/dashboard/UtilizationCard';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    vehicleType: 'ALL',
    status: 'ALL'
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams(filters);
      const response = await fetch(`/api/dashboard?${params.toString()}`);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  return (
    <div className="min-h-screen bg-surface p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Executive Fleet Overview</p>
        </div>

        {/* Filters */}
        <FiltersBar filters={filters} setFilters={setFilters} />

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Active Fleet"
            value={data?.activeFleet ?? 0}
            icon={Truck}
            subtext="+3% from yesterday"
            trend="up"
            loading={loading}
          />
          <KPICard
            title="Maintenance Alerts"
            value={data?.maintenanceAlerts ?? 0}
            icon={AlertTriangle}
            subtext="2 vehicles in backlog"
            trend="down"
            loading={loading}
          />
          <KPICard
            title="Pending Cargo"
            value={data?.pendingCargo ?? 0}
            icon={Package}
            subtext="On track for delivery"
            trend="neutral"
            loading={loading}
          />
          <KPICard
            title="Utilization Rate"
            value={`${data?.utilizationRate ?? 0}%`}
            icon={BarChart3}
            subtext="Target: 85%"
            trend="up"
            loading={loading}
          />
        </div>

        {/* Detailed Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <UtilizationCard rate={data?.utilizationRate ?? 0} loading={loading} />
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Fleet Distribution</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-sm text-gray-700">Trucks</span>
                </div>
                <span className="text-sm font-bold">65%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary-light" />
                  <span className="text-sm text-gray-700">Vans</span>
                </div>
                <span className="text-sm font-bold">35%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
