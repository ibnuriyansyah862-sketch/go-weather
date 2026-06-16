import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, LayersControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { getMapData } from '../api/dashboard';
import type { MapData, MapMarker } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createColorIcon = (color: string, size = 16) =>
  L.divIcon({
    html: `<div style="
      width:${size}px;height:${size}px;border-radius:50%;
      background:${color};border:2.5px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.5)
    "></div>`,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

const LEGEND = [
  { color: '#3b82f6', label: 'Weather Station' },
  { color: '#f97316', label: 'Earthquake' },
  { color: '#ef4444', label: 'Tsunami Alert' },
];

export default function MapPage() {
  const [mapData, setMapData] = useState<MapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'weather' | 'earthquake' | 'tsunami'>('all');

  useEffect(() => {
    getMapData().then(setMapData).catch(console.error).finally(() => setLoading(false));
  }, []);

  const shouldShow = (type: MapMarker['type']) => filter === 'all' || filter === type;

  if (loading) return <LoadingSpinner className="h-full" />;

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex flex-wrap items-center gap-3">
        <span className="text-slate-300 text-sm font-medium">Filter:</span>
        {(['all', 'weather', 'earthquake', 'tsunami'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {f === 'all' ? 'All Markers' : f === 'weather' ? `Weather (${mapData?.weather.length ?? 0})` : f === 'earthquake' ? `Earthquakes (${mapData?.earthquakes.length ?? 0})` : `Tsunami (${mapData?.tsunamis.length ?? 0})`}
          </button>
        ))}

        {/* Legend */}
        <div className="ml-auto flex items-center gap-4">
          {LEGEND.map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full border border-white/50" style={{ backgroundColor: l.color }} />
              <span className="text-slate-400 text-xs">{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1">
        <MapContainer
          center={[-2.5, 118]}
          zoom={5}
          style={{ width: '100%', height: '100%' }}
          scrollWheelZoom
        >
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="Dark">
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Standard">
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap contributors'
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Satellite">
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution="Tiles &copy; Esri"
              />
            </LayersControl.BaseLayer>
          </LayersControl>

          {shouldShow('weather') && mapData?.weather.map((m) => (
            <Marker key={`w-${m.id}`} position={[m.latitude, m.longitude]} icon={createColorIcon('#3b82f6')}>
              <Popup>
                <div className="text-sm min-w-36">
                  <p className="font-bold text-blue-600 mb-1">🌤 {m.name}</p>
                  <div className="space-y-0.5 text-gray-700">
                    <p>Lat: {m.latitude.toFixed(4)}, Lon: {m.longitude.toFixed(4)}</p>
                    <p>Temperature: <strong>{(m.data as { temperature?: number }).temperature ?? 'N/A'}°C</strong></p>
                    <p>Condition: {(m.data as { condition?: string }).condition ?? '-'}</p>
                    <p>Humidity: {(m.data as { humidity?: number }).humidity ?? '-'}%</p>
                    <p>AQI: {(m.data as { aqi?: number }).aqi ?? '-'} ({(m.data as { aqi_category?: string }).aqi_category ?? '-'})</p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {shouldShow('earthquake') && mapData?.earthquakes.map((m) => (
            <Marker
              key={`e-${m.id}`}
              position={[m.latitude, m.longitude]}
              icon={createColorIcon(
                (m.data as { magnitude?: number }).magnitude! >= 6 ? '#dc2626' : '#f97316',
                (m.data as { magnitude?: number }).magnitude! >= 6 ? 20 : 14
              )}
            >
              <Popup>
                <div className="text-sm min-w-40">
                  <p className="font-bold text-orange-600 mb-1">⚡ Earthquake</p>
                  <div className="space-y-0.5 text-gray-700">
                    <p>📍 {m.name}</p>
                    <p>Lat: {m.latitude.toFixed(4)}, Lon: {m.longitude.toFixed(4)}</p>
                    <p>Magnitude: <strong>M{(m.data as { magnitude?: number }).magnitude ?? '-'}</strong></p>
                    <p>Depth: {(m.data as { depth?: number }).depth ?? '-'} km</p>
                    <p>Time: {(m.data as { occurred_at?: string }).occurred_at ? formatDate((m.data as { occurred_at: string }).occurred_at) : '-'}</p>
                    {(m.data as { has_tsunami_potential?: boolean }).has_tsunami_potential && (
                      <p className="text-red-600 font-medium">⚠ Tsunami Potential</p>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {shouldShow('tsunami') && mapData?.tsunamis.map((m) => (
            <Marker key={`t-${m.id}`} position={[m.latitude, m.longitude]} icon={createColorIcon('#ef4444', 20)}>
              <Popup>
                <div className="text-sm min-w-40">
                  <p className="font-bold text-red-600 mb-1">🌊 Tsunami Alert</p>
                  <div className="space-y-0.5 text-gray-700">
                    <p>📍 {m.name}</p>
                    <p>Lat: {m.latitude.toFixed(4)}, Lon: {m.longitude.toFixed(4)}</p>
                    <p>Status: <strong>{(m.data as { status?: string }).status ?? '-'}</strong></p>
                    <p>Area: {(m.data as { affected_area?: string }).affected_area ?? '-'}</p>
                    <p>Time: {(m.data as { alert_time?: string }).alert_time ? formatDate((m.data as { alert_time: string }).alert_time) : '-'}</p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
