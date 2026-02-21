import React from 'react';
import FleetSummaryGrid from '../components/dashboard/FleetSummaryGrid';
import { KPISkeletons } from '../components/dashboard/Skeletons';
import { useEffect, useState } from 'react';

export default function Fleet() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // lightweight mock fetch — replace with real service
    (async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/dashboard');
        const json = await res.ok ? await res.json() : { fleet: [] };
        setData(json);
      } catch (e) {
        setData({ fleet: [] });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-brown-900">Fleet</h1>
            <p className="text-sm text-brown-400">All vehicles & statuses</p>
          </div>
        </div>

        {loading ? <KPISkeletons /> : <FleetSummaryGrid vehicles={data?.fleet ?? []} />}
      </div>
    </div>
  );
}
