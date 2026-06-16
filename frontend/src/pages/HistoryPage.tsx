import { useEffect, useState } from 'react';
import { Clock, Activity, Waves } from 'lucide-react';
import { getAllEarthquakes } from '../api/earthquakes';
import { getTsunamiHistory } from '../api/tsunami';
import type { EarthquakeData, TsunamiAlert } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EarthquakeTable from '../components/earthquake/EarthquakeTable';
import TsunamiAlertCard from '../components/tsunami/TsunamiAlertCard';

export default function HistoryPage() {
  const [earthquakes, setEarthquakes] = useState<EarthquakeData[]>([]);
  const [tsunamis, setTsunamis] = useState<TsunamiAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'earthquakes' | 'tsunamis'>('earthquakes');

  useEffect(() => {
    Promise.all([
      getAllEarthquakes({ days: 30 }),
      getTsunamiHistory(),
    ])
      .then(([eqRes, tsData]) => {
        setEarthquakes(eqRes.data?.data ?? []);
        setTsunamis(tsData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner className="h-64" />;

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h2 className="text-white text-xl font-bold">History</h2>
        <p className="text-slate-400 text-sm">Recent earthquake and tsunami event records</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-500/20 rounded-lg">
              <Activity size={18} className="text-orange-400" />
            </div>
            <div>
              <p className="text-slate-400 text-xs">Earthquakes (30d)</p>
              <p className="text-white text-2xl font-bold">{earthquakes.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/20 rounded-lg">
              <Waves size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-xs">Tsunami Alerts (Total)</p>
              <p className="text-white text-2xl font-bold">{tsunamis.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTab('earthquakes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'earthquakes' ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <Activity size={15} />
          Earthquakes ({earthquakes.length})
        </button>
        <button
          onClick={() => setTab('tsunamis')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'tsunamis' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <Waves size={15} />
          Tsunami Alerts ({tsunamis.length})
        </button>
      </div>

      {tab === 'earthquakes' ? (
        <div className="bg-slate-800 rounded-xl border border-slate-700">
          <div className="px-4 py-3 border-b border-slate-700 flex items-center gap-2">
            <Clock size={15} className="text-slate-400" />
            <span className="text-white text-sm font-semibold">Recent Earthquakes (Last 30 Days)</span>
          </div>
          <EarthquakeTable data={earthquakes} />
        </div>
      ) : (
        <div>
          {tsunamis.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Waves size={48} className="mx-auto mb-3 opacity-30" />
              <p>No tsunami alert history</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tsunamis.map((t) => <TsunamiAlertCard key={t.id} alert={t} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
