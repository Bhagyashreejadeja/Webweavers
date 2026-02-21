import React from 'react';

export default function Routes() {
  const sample = [
    { id: 1, name: 'Mumbai – Pune', distance: '150 km', avgTime: '3h' },
    { id: 2, name: 'Delhi – Agra', distance: '200 km', avgTime: '4h' },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-brown-900">Routes</h1>
            <p className="text-sm text-brown-400">Manage route presets and reports</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-gray-100">
                  <th className="px-4 py-3 text-sm font-semibold text-brown-400">Route</th>
                  <th className="px-4 py-3 text-sm font-semibold text-brown-400">Distance</th>
                  <th className="px-4 py-3 text-sm font-semibold text-brown-400">Avg Time</th>
                </tr>
              </thead>
              <tbody>
                {sample.map(r => (
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">{r.name}</td>
                    <td className="px-4 py-3">{r.distance}</td>
                    <td className="px-4 py-3">{r.avgTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
