import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import MapPage from './pages/MapPage';
import WeatherPage from './pages/WeatherPage';
import AirQualityPage from './pages/AirQualityPage';
import EarthquakePage from './pages/EarthquakePage';
import TsunamiPage from './pages/TsunamiPage';
import HistoryPage from './pages/HistoryPage';
import AdminPage from './pages/AdminPage';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/map': 'Interactive Map',
  '/weather': 'Weather',
  '/air-quality': 'Air Quality',
  '/earthquakes': 'Earthquakes',
  '/tsunami': 'Tsunami Alerts',
  '/history': 'History',
  '/admin': 'Admin Panel',
};

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const title = pageTitles[location.pathname] ?? 'Indonesia Disaster & Weather Monitor';

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} title={title} />

        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/air-quality" element={<AirQualityPage />} />
            <Route path="/earthquakes" element={<EarthquakePage />} />
            <Route path="/tsunami" element={<TsunamiPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
