import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Thermometer, Droplets, Wind, Eye, Gauge, RefreshCw } from 'lucide-react';
import { getCurrentWeather, refreshWeather } from '../api/weather';
import type { WeatherWithLocation } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';

function getWeatherEmoji(condition: string | null): string {
  if (!condition) return '🌤';
  const c = condition.toLowerCase();
  if (c.includes('thunder')) return '⛈';
  if (c.includes('rain')) return '🌧';
  if (c.includes('cloud')) return '⛅';
  if (c.includes('clear') || c.includes('sunny')) return '☀️';
  if (c.includes('fog') || c.includes('mist')) return '🌫';
  return '🌤';
}

export default function WeatherPage() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') ?? '';
  const [data, setData] = useState<WeatherWithLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshingId, setRefreshingId] = useState<number | null>(null);

  useEffect(() => {
    getCurrentWeather()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleRefresh = async (locationId: number) => {
    setRefreshingId(locationId);
    try {
      const updated = await refreshWeather(locationId);
      setData((prev) =>
        prev.map((item) =>
          item.location.id === locationId ? { location: updated.location, weather: updated.weather } : item
        )
      );
    } catch (err) {
      console.error(err);
    } finally {
      setRefreshingId(null);
    }
  };

  const filtered = data.filter((item) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.location.name.toLowerCase().includes(q) ||
      item.location.province.toLowerCase().includes(q) ||
      item.location.city.toLowerCase().includes(q)
    );
  });

  if (loading) return <LoadingSpinner className="h-64" />;

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h2 className="text-white text-xl font-bold">Weather Monitoring</h2>
        <p className="text-slate-400 text-sm">Current weather conditions across Indonesia</p>
        {searchQuery && (
          <p className="text-blue-400 text-sm mt-1">
            Showing results for: <strong>"{searchQuery}"</strong> ({filtered.length} found)
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Thermometer size={48} className="mx-auto mb-3 opacity-30" />
          <p>No weather data found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div key={item.location.id} className="bg-slate-800 rounded-xl border border-slate-700 p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold">{item.location.name}</h3>
                  <p className="text-slate-400 text-xs">{item.location.province}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{getWeatherEmoji(item.weather?.condition ?? null)}</span>
                  <button
                    onClick={() => handleRefresh(item.location.id)}
                    disabled={refreshingId === item.location.id}
                    className="text-slate-500 hover:text-slate-300 transition-colors p-1"
                    aria-label="Refresh weather"
                  >
                    <RefreshCw size={14} className={refreshingId === item.location.id ? 'animate-spin' : ''} />
                  </button>
                </div>
              </div>

              {item.weather ? (
                <>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-white text-4xl font-bold">{Math.round(item.weather.temperature)}°</span>
                    <span className="text-slate-400 text-lg">C</span>
                    <span className="text-slate-400 text-sm ml-2">{item.weather.condition}</span>
                  </div>
                  <p className="text-slate-500 text-xs mb-4">Feels like {Math.round(item.weather.feels_like)}°C</p>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Droplets size={14} className="text-blue-400" />
                      <span className="text-slate-400">Humidity</span>
                      <span className="text-slate-200 ml-auto">{item.weather.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Wind size={14} className="text-green-400" />
                      <span className="text-slate-400">Wind</span>
                      <span className="text-slate-200 ml-auto">{item.weather.wind_speed} m/s</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Eye size={14} className="text-yellow-400" />
                      <span className="text-slate-400">Visibility</span>
                      <span className="text-slate-200 ml-auto">{item.weather.visibility ? `${(item.weather.visibility / 1000).toFixed(1)} km` : 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Gauge size={14} className="text-purple-400" />
                      <span className="text-slate-400">Pressure</span>
                      <span className="text-slate-200 ml-auto">{item.weather.pressure} hPa</span>
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs mt-3 pt-3 border-t border-slate-700">
                    Updated: {new Date(item.weather.recorded_at).toLocaleTimeString('id-ID')}
                  </p>
                </>
              ) : (
                <div className="text-center py-6 text-slate-500 text-sm">
                  No weather data available
                  <button onClick={() => handleRefresh(item.location.id)} className="block mx-auto mt-2 text-blue-400 hover:text-blue-300 text-xs">
                    Fetch now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
