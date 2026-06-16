import { useEffect, useState } from 'react';
import { Wind } from 'lucide-react';
import { getCurrentAirQuality } from '../api/airquality';
import type { AirQualityWithLocation } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';

function getAqiColor(aqi: number | null) {
  if (!aqi) return { bg: 'bg-gray-500', text: 'text-gray-400', label: 'Unknown' };
  if (aqi <= 50) return { bg: 'bg-green-500', text: 'text-green-400', label: 'Good' };
  if (aqi <= 100) return { bg: 'bg-yellow-500', text: 'text-yellow-400', label: 'Moderate' };
  if (aqi <= 150) return { bg: 'bg-orange-500', text: 'text-orange-400', label: 'Unhealthy (Sensitive)' };
  if (aqi <= 200) return { bg: 'bg-red-500', text: 'text-red-400', label: 'Unhealthy' };
  if (aqi <= 300) return { bg: 'bg-purple-500', text: 'text-purple-400', label: 'Very Unhealthy' };
  return { bg: 'bg-rose-900', text: 'text-rose-300', label: 'Hazardous' };
}

function AqiGauge({ aqi }: { aqi: number }) {
  const pct = Math.min((aqi / 300) * 100, 100);
  const color = getAqiColor(aqi);
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>0</span><span>150</span><span>300+</span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full ${color.bg} rounded-full transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function AirQualityPage() {
  const [data, setData] = useState<AirQualityWithLocation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentAirQuality().then(setData).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner className="h-64" />;

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h2 className="text-white text-xl font-bold">Air Quality Monitoring</h2>
        <p className="text-slate-400 text-sm">AQI and pollutant levels across Indonesia</p>
      </div>

      {/* AQI Legend */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 mb-6">
        <h3 className="text-white text-sm font-semibold mb-3">AQI Scale Reference</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { range: '0-50', label: 'Good', color: 'bg-green-500' },
            { range: '51-100', label: 'Moderate', color: 'bg-yellow-500' },
            { range: '101-150', label: 'Unhealthy (Sensitive)', color: 'bg-orange-500' },
            { range: '151-200', label: 'Unhealthy', color: 'bg-red-500' },
            { range: '201-300', label: 'Very Unhealthy', color: 'bg-purple-500' },
            { range: '300+', label: 'Hazardous', color: 'bg-rose-900' },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5 text-xs text-slate-300">
              <div className={`w-3 h-3 rounded ${l.color}`} />
              <span>{l.range} {l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Wind size={48} className="mx-auto mb-3 opacity-30" />
          <p>No air quality data available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data.map((item) => {
            const aq = item.air_quality;
            const colors = getAqiColor(aq?.aqi ?? null);
            return (
              <div key={item.location.id} className="bg-slate-800 rounded-xl border border-slate-700 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-semibold">{item.location.name}</h3>
                    <p className="text-slate-400 text-xs">{item.location.province}</p>
                  </div>
                  <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors.bg} bg-opacity-20 ${colors.text}`}>
                    {aq?.category ?? 'N/A'}
                  </div>
                </div>

                {aq ? (
                  <>
                    <div className="text-center py-2">
                      <span className={`text-5xl font-bold ${colors.text}`}>{aq.aqi}</span>
                      <p className="text-slate-400 text-xs mt-1">AQI</p>
                      <AqiGauge aqi={aq.aqi} />
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {[
                        { label: 'PM2.5', value: aq.pm25, unit: 'µg/m³' },
                        { label: 'PM10', value: aq.pm10, unit: 'µg/m³' },
                        { label: 'CO', value: aq.co, unit: 'µg/m³' },
                        { label: 'NO₂', value: aq.no2, unit: 'µg/m³' },
                        { label: 'SO₂', value: aq.so2, unit: 'µg/m³' },
                        { label: 'O₃', value: aq.o3, unit: 'µg/m³' },
                      ].map((p) => (
                        <div key={p.label} className="bg-slate-700/50 rounded-lg p-2 text-center">
                          <p className="text-slate-400 text-xs">{p.label}</p>
                          <p className="text-white text-sm font-semibold">{p.value ?? '-'}</p>
                        </div>
                      ))}
                    </div>

                    <p className="text-slate-600 text-xs mt-3 pt-3 border-t border-slate-700">
                      Updated: {new Date(aq.recorded_at).toLocaleTimeString('id-ID')}
                    </p>
                  </>
                ) : (
                  <div className="text-center py-8 text-slate-500 text-sm">No data available</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
