import { useEffect, useState } from 'react';
import { Activity, RefreshCw } from 'lucide-react';
import { getLatestEarthquakes, getAllEarthquakes } from '../api/earthquakes';
import type { EarthquakeData } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EarthquakeTable from '../components/earthquake/EarthquakeTable';

export default function EarthquakePage() {
  const [data, setData] = useState<EarthquakeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [days, setDays] = useState(7);
  const [minMag, setMinMag] = useState(0);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getAllEarthquakes({ days, min_magnitude: minMag > 0 ? minMag : undefined });
      setData(res.data?.data ?? []);
    } catch {
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBmkgSync = async () => {
    setRefreshing(true);
    try {
      await getLatestEarthquakes();
      await load();
    } catch (err) {
      console.error(err);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => { load(); }, [days, minMag]);

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Earthquake Monitoring</h2>
          <p className="text-slate-400 text-sm">Data sourced from BMKG</p>
        </div>
        <button
          onClick={handleBmkgSync}
          disabled={refreshing}
          className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm transition-colors"
        >
          <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
          Sync from BMKG
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-slate-400 text-sm">Period:</label>
          {[3, 7, 14, 30].map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                days === d ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {d}d
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <label className="text-slate-400 text-sm">Min Mag:</label>
          {[0, 3, 4, 5, 6].map((m) => (
            <button
              key={m}
              onClick={() => setMinMag(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                minMag === m ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {m === 0 ? 'All' : `M${m}+`}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700">
        <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-orange-400" />
            <h3 className="text-white font-semibold text-sm">Earthquake Events</h3>
          </div>
          <span className="text-slate-400 text-xs">{data.length} events</span>
        </div>

        {loading ? (
          <LoadingSpinner className="py-16" />
        ) : (
          <EarthquakeTable data={data} />
        )}
      </div>
    </div>
  );
}
