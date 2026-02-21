import { useState, useEffect } from 'react';
import { Search, Filter, Layers, ArrowUpDown, Info, UserCheck, ShieldAlert, Clock, Ban } from 'lucide-react';
import { motion } from 'motion/react';

export default function DriverProfiles() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/drivers');
      const data = await response.json();
      setDrivers(data);
    } catch (err) {
      console.error("Error fetching drivers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const toggleDuty = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'On Duty' ? 'Taking a Break' : currentStatus === 'Taking a Break' ? 'Suspended' : 'On Duty';
    try {
      const response = await fetch(`/api/drivers/${id}/duty`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ duty_status: nextStatus })
      });
      if (response.ok) {
        fetchDrivers();
      }
    } catch (err) {
      console.error("Error updating duty status:", err);
    }
  };

  const filteredDrivers = drivers.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) || 
    d.license_no.includes(search)
  );

  return (
    <div className="min-h-screen bg-surface p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Driver Performance & Safety Profiles</h1>
          <p className="text-sm text-gray-500">Monitor driver legality and performance</p>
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

        {/* Drivers Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Name</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">License#</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Expiry</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Completion Rate</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Safety Score</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Complaints</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-rose-500">Duty Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  [...Array(3)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {[...Array(7)].map((_, j) => (
                        <td key={j} className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-full"></div></td>
                      ))}
                    </tr>
                  ))
                ) : filteredDrivers.map((driver) => (
                  <tr key={driver.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {driver.name.charAt(0)}
                        </div>
                        <span className="text-sm font-bold text-gray-900">{driver.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{driver.license_no}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{driver.expiry}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden min-w-[60px]">
                          <div className="h-full bg-emerald-500" style={{ width: `${driver.completion_rate}%` }} />
                        </div>
                        <span className="text-xs font-bold text-gray-700">{driver.completion_rate}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden min-w-[60px]">
                          <div className="h-full bg-primary" style={{ width: `${driver.safety_score}%` }} />
                        </div>
                        <span className="text-xs font-bold text-gray-700">{driver.safety_score}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                        driver.complaints > 2 ? 'bg-rose-50 text-rose-600' : 'bg-gray-50 text-gray-600'
                      }`}>
                        {driver.complaints}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleDuty(driver.id, driver.duty_status)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                          driver.duty_status === 'On Duty' ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' :
                          driver.duty_status === 'Taking a Break' ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' :
                          'bg-rose-50 text-rose-600 hover:bg-rose-100'
                        }`}
                      >
                        {driver.duty_status === 'On Duty' && <UserCheck className="w-3 h-3" />}
                        {driver.duty_status === 'Taking a Break' && <Clock className="w-3 h-3" />}
                        {driver.duty_status === 'Suspended' && <Ban className="w-3 h-3" />}
                        {driver.duty_status}
                      </button>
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
              This page is all about the people driving your vehicles. It helps you make sure they are legal to drive and doing a good job.
            </p>
          </div>
          
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">How it Works:</h2>
            <ul className="space-y-4">
              <li>
                <div className="flex items-center gap-2 mb-1">
                  <ShieldAlert className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-gray-800">The “Paperwork” Check:</span>
                </div>
                <p className="text-sm text-gray-500">You store the driver’s license number and when it expires.</p>
              </li>
              <li>
                <div className="flex items-center gap-2 mb-1">
                  <Ban className="w-4 h-4 text-rose-600" />
                  <span className="font-bold text-gray-800">The “Safety Lock” Rule:</span>
                </div>
                <p className="text-sm text-gray-500 italic p-3 bg-rose-50 rounded-lg border border-rose-100 text-rose-600">
                  If a driver’s license expires, the system automatically locks them. You won’t be able to assign them to any new trips until they renew it.
                </p>
              </li>
              <li>
                <span className="font-bold text-gray-800">Performance Scores:</span>
                <p className="text-sm text-gray-500">The system gives drivers a “Safety Score” based on things like finishing trips on time and reported issues.</p>
              </li>
              <li>
                <span className="font-bold text-gray-800">Duty Status:</span>
                <p className="text-sm text-gray-500">A simple switch to show if a driver is currently “On Duty,” “Taking a Break,” or “Suspended.”</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
