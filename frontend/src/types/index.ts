export interface Location {
  id: number;
  name: string;
  province: string;
  city: string;
  latitude: number;
  longitude: number;
  is_active: boolean;
}

export interface WeatherData {
  id: number;
  location_id: number;
  temperature: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  wind_direction: string;
  condition: string;
  icon: string;
  visibility: number;
  pressure: number;
  recorded_at: string;
}

export interface AirQualityData {
  id: number;
  location_id: number;
  aqi: number;
  category: string;
  pm25: number;
  pm10: number;
  co: number;
  no2: number;
  so2: number;
  o3: number;
  recorded_at: string;
}

export interface EarthquakeData {
  id: number;
  magnitude: number;
  depth: number;
  latitude: number;
  longitude: number;
  location: string;
  region: string;
  description: string;
  has_tsunami_potential: boolean;
  source: string;
  occurred_at: string;
}

export interface TsunamiAlert {
  id: number;
  status: 'WARNING' | 'WATCH' | 'ADVISORY' | 'INFORMATION' | 'ALL_CLEAR';
  affected_area: string;
  latitude: number;
  longitude: number;
  magnitude: number;
  description: string;
  source: string;
  alert_time: string;
  expires_at: string | null;
  is_active: boolean;
}

export interface DashboardSummary {
  temperature: {
    value: number | null;
    unit: string;
    location: string | null;
    condition: string | null;
  };
  air_quality: {
    aqi: number | null;
    category: string | null;
    location: string | null;
  };
  earthquakes: {
    total: number;
    period: string;
  };
  tsunami_warnings: {
    active: number;
  };
}

export interface MapMarker {
  id: number;
  type: 'weather' | 'earthquake' | 'tsunami';
  name: string;
  latitude: number;
  longitude: number;
  data: Record<string, unknown>;
}

export interface MapData {
  weather: MapMarker[];
  earthquakes: MapMarker[];
  tsunamis: MapMarker[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface WeatherWithLocation {
  location: Location;
  weather: WeatherData | null;
}

export interface AirQualityWithLocation {
  location: Location;
  air_quality: AirQualityData | null;
}
