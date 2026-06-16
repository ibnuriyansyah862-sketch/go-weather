import { useEffect, useState } from 'react';
import { Waves } from 'lucide-react';
import { getActiveTsunamiAlerts, getTsunamiHistory } from '../api/tsunami';
import type { TsunamiAlert } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import TsunamiAlertCard from '../components/tsunami/TsunamiAlertCard';

export default function TsunamiPage() {
  const [active, setActive] = useState<TsunamiAlert[]>([]);
  const [history, setHistory] = useState<TsunamiAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'active' | 'history'>('active');

  useEffect(() => {
    Promise.all([getActiveTsunamiAlerts(), getTsunamiHistory()])
      .then(([activeData, historyData]) => {
        setActive(activeData);
        setHistory(historyData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner className="h-64" />;

  const displayed = tab === 'active' ? active : history;

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Tsunami Monitoring</h2>
          <p className="text-slate-400 text-sm">Data sourced from BMKG</p>
        </div>
        {active.length > 0 && (
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-400 text-sm font-medium">{active.length} Active Alert{active.length !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab('active')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'active' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          Active Alerts
          {active.length > 0 && (
            <span className="ml-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {active.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setTab('history')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'history' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          History
        </button>
      </div>

      {displayed.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Waves size={56} className="mb-3 text-green-500/40" />
          <p className="text-lg font-medium">
            {tab === 'active' ? 'No Active Alerts' : 'No Alert History'}
          </p>
          <p className="text-sm mt-1">
            {tab === 'active' ? 'All coastal areas are clear' : 'No past tsunami alerts found'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayed.map((alert) => (
            <TsunamiAlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      )}
    </div>
  );
}
