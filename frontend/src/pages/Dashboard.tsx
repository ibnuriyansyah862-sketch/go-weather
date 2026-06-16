import { useEffect, useState } from 'react';
import { Thermometer, Wind, Activity, Waves, RefreshCw } from 'lucide-react';
import { getDashboardSummary } from '../api/dashboard';
import { getRecentEarthquakes } from '../api/earthquakes';
import { getActiveTsunamiAlerts } from '../api/tsunami';
import type { DashboardSummary, EarthquakeData, TsunamiAlert } from '../types';
import StatCard from '../components/common/StatCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EarthquakeTable from '../components/earthquake/EarthquakeTable';
import TsunamiAlertCard from '../components/tsunami/TsunamiAlertCard';
import MiniMap from '../components/map/MiniMap';

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [earthquakes, setEarthquakes] = useState<EarthquakeData[]>([]);
  const [tsunamis, setTsunamis] = useState<TsunamiAlert[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [summaryData, eqData, tsData] = await Promise.all([
        getDashboardSummary(),
        getRecentEarthquakes(),
        getActiveTsunamiAlerts(),
      ]);
      setSummary(summaryData);
      setEarthquakes(eqData);
      setTsunamis(tsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const getAqiColor = (aqi: number | null): 'green' | 'orange' | 'red' => {
    if (!aqi) return 'green';
    if (aqi <= 50) return 'green';
    if (aqi <= 100) return 'orange';
    return 'red';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl font-bold">Overview</h2>
          <p className="text-slate-400 text-sm">Real-time monitoring across Indonesia</p>
        </div>
        <button
          onClick={load}
          className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-2 rounded-lg text-sm transition-colors"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Current Temperature"
          value={summary?.temperature.value != null ? `${summary.temperature.value}°C` : 'N/A'}
          subtitle={summary?.temperature.location ?? 'Jakarta'}
          icon={<Thermometer size={22} />}
          color="blue"
          trend={summary?.temperature.condition ?? ''}
        />
        <StatCard
          title="Air Quality Index"
          value={summary?.air_quality.aqi ?? 'N/A'}
          subtitle={summary?.air_quality.category ?? '-'}
          icon={<Wind size={22} />}
          color={getAqiColor(summary?.air_quality.aqi ?? null)}
          trend={summary?.air_quality.location ?? ''}
        />
        <StatCard
          title="Recent Earthquakes"
          value={summary?.earthquakes.total ?? 0}
          subtitle={summary?.earthquakes.period ?? 'Last 7 days'}
          icon={<Activity size={22} />}
          color="orange"
        />
        <StatCard
          title="Tsunami Warnings"
          value={summary?.tsunami_warnings.active ?? 0}
          subtitle={summary?.tsunami_warnings.active === 0 ? 'No active alerts' : 'Active alerts'}
          icon={<Waves size={22} />}
          color={summary?.tsunami_warnings.active ? 'red' : 'green'}
        />
      </div>

      {/* Map + Alerts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden" style={{ height: 380 }}>
          <div className="px-4 py-3 border-b border-slate-700">
            <h3 className="text-white font-semibold text-sm">Live Map Preview</h3>
          </div>
          <div style={{ height: 'calc(100% - 48px)' }}>
            <MiniMap />
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
          <h3 className="text-white font-semibold text-sm mb-3">
            Tsunami Alerts
            {tsunamis.length > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {tsunamis.length}
              </span>
            )}
          </h3>
          {tsunamis.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-slate-400">
              <Waves size={36} className="mb-2 text-green-500 opacity-60" />
              <p className="text-sm">No active tsunami alerts</p>
              <p className="text-xs mt-1">All clear</p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-72">
              {tsunamis.map((t) => <TsunamiAlertCard key={t.id} alert={t} compact />)}
            </div>
          )}
        </div>
      </div>

      {/* Recent Earthquakes Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700">
        <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between">
          <h3 className="text-white font-semibold text-sm">Recent Earthquakes</h3>
          <span className="text-slate-400 text-xs">Last 7 days</span>
        </div>
        <EarthquakeTable data={earthquakes} />
      </div>
    </div>
  );
}
