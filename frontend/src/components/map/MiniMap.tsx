import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getMapData } from '../../api/dashboard';
import type { MapData, MapMarker } from '../../types';
import LoadingSpinner from '../common/LoadingSpinner';

// Fix default icon issue with webpack/vite
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createIcon = (color: string) =>
  L.divIcon({
    html: `<div style="
      width:14px;height:14px;border-radius:50%;
      background:${color};border:2px solid white;
      box-shadow:0 1px 4px rgba(0,0,0,0.5)
    "></div>`,
    className: '',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });

const weatherIcon = createIcon('#3b82f6');
const earthquakeIcon = createIcon('#f97316');
const tsunamiIcon = createIcon('#ef4444');

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function MapBounds({ markers }: { markers: MapMarker[] }) {
  const map = useMap();
  useEffect(() => {
    if (markers.length > 0) {
      const bounds = L.latLngBounds(markers.map((m) => [m.latitude, m.longitude]));
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [20, 20], maxZoom: 8 });
      }
    }
  }, [markers, map]);
  return null;
}

interface MiniMapProps {
  fullscreen?: boolean;
}

export default function MiniMap({ fullscreen = false }: MiniMapProps) {
  const [mapData, setMapData] = useState<MapData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMapData()
      .then(setMapData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <LoadingSpinner className="h-full" />;
  }

  const allMarkers = [
    ...(mapData?.weather ?? []),
    ...(mapData?.earthquakes ?? []),
    ...(mapData?.tsunamis ?? []),
  ];

  return (
    <MapContainer
      center={[-2.5, 118]}
      zoom={5}
      style={{ width: '100%', height: '100%' }}
      scrollWheelZoom={fullscreen}
      zoomControl={fullscreen}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />
      {allMarkers.length > 0 && <MapBounds markers={allMarkers} />}

      {mapData?.weather.map((marker) => (
        <Marker key={`w-${marker.id}`} position={[marker.latitude, marker.longitude]} icon={weatherIcon}>
          <Popup>
            <div className="text-sm">
              <p className="font-bold">{marker.name}</p>
              <p>🌡 {(marker.data as { temperature?: number }).temperature ?? 'N/A'}°C</p>
              <p>⛅ {(marker.data as { condition?: string }).condition ?? '-'}</p>
              <p>💧 Humidity: {(marker.data as { humidity?: number }).humidity ?? '-'}%</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {mapData?.earthquakes.map((marker) => (
        <Marker key={`e-${marker.id}`} position={[marker.latitude, marker.longitude]} icon={earthquakeIcon}>
          <Popup>
            <div className="text-sm">
              <p className="font-bold">Earthquake</p>
              <p>📍 {marker.name}</p>
              <p>⚡ M{(marker.data as { magnitude?: number }).magnitude ?? '-'}</p>
              <p>📏 Depth: {(marker.data as { depth?: number }).depth ?? '-'} km</p>
              <p>🕒 {(marker.data as { occurred_at?: string }).occurred_at ? formatDate((marker.data as { occurred_at: string }).occurred_at) : '-'}</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {mapData?.tsunamis.map((marker) => (
        <Marker key={`t-${marker.id}`} position={[marker.latitude, marker.longitude]} icon={tsunamiIcon}>
          <Popup>
            <div className="text-sm">
              <p className="font-bold text-red-600">⚠ Tsunami Alert</p>
              <p>📍 {marker.name}</p>
              <p>Status: {(marker.data as { status?: string }).status ?? '-'}</p>
              <p>🕒 {(marker.data as { alert_time?: string }).alert_time ? formatDate((marker.data as { alert_time: string }).alert_time) : '-'}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
