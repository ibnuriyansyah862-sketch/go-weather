<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\EarthquakeData;
use App\Models\Location;
use App\Models\TsunamiAlert;
use App\Models\WeatherData;
use App\Models\AirQualityData;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function summary(): JsonResponse
    {
        // Latest temperature from Jakarta
        $latestWeather = WeatherData::with('location')
            ->latest('recorded_at')
            ->first();

        // Latest AQI
        $latestAQI = AirQualityData::with('location')
            ->latest('recorded_at')
            ->first();

        // Recent earthquakes (last 7 days)
        $recentEarthquakes = EarthquakeData::where('occurred_at', '>=', now()->subDays(7))->count();

        // Active tsunami warnings
        $activeTsunamis = TsunamiAlert::where('is_active', true)->count();

        return response()->json([
            'success' => true,
            'data' => [
                'temperature' => [
                    'value' => $latestWeather?->temperature,
                    'unit' => '°C',
                    'location' => $latestWeather?->location?->name,
                    'condition' => $latestWeather?->condition,
                ],
                'air_quality' => [
                    'aqi' => $latestAQI?->aqi,
                    'category' => $latestAQI?->category,
                    'location' => $latestAQI?->location?->name,
                ],
                'earthquakes' => [
                    'total' => $recentEarthquakes,
                    'period' => 'Last 7 days',
                ],
                'tsunami_warnings' => [
                    'active' => $activeTsunamis,
                ],
            ],
        ]);
    }

    public function mapData(): JsonResponse
    {
        // Weather markers
        $weatherMarkers = Location::with(['latestWeather', 'latestAirQuality'])
            ->where('is_active', true)
            ->get()
            ->map(fn($loc) => [
                'id' => $loc->id,
                'type' => 'weather',
                'name' => $loc->name,
                'latitude' => (float) $loc->latitude,
                'longitude' => (float) $loc->longitude,
                'data' => [
                    'temperature' => $loc->latestWeather?->temperature,
                    'condition' => $loc->latestWeather?->condition,
                    'humidity' => $loc->latestWeather?->humidity,
                    'aqi' => $loc->latestAirQuality?->aqi,
                    'aqi_category' => $loc->latestAirQuality?->category,
                ],
            ]);

        // Earthquake markers (last 30 days)
        $earthquakeMarkers = EarthquakeData::where('occurred_at', '>=', now()->subDays(30))
            ->orderByDesc('occurred_at')
            ->get()
            ->map(fn($eq) => [
                'id' => $eq->id,
                'type' => 'earthquake',
                'name' => $eq->location,
                'latitude' => (float) $eq->latitude,
                'longitude' => (float) $eq->longitude,
                'data' => [
                    'magnitude' => $eq->magnitude,
                    'depth' => $eq->depth,
                    'location' => $eq->location,
                    'occurred_at' => $eq->occurred_at?->toISOString(),
                    'has_tsunami_potential' => $eq->has_tsunami_potential,
                ],
            ]);

        // Tsunami markers
        $tsunamiMarkers = TsunamiAlert::where('is_active', true)
            ->whereNotNull('latitude')
            ->get()
            ->map(fn($ts) => [
                'id' => $ts->id,
                'type' => 'tsunami',
                'name' => $ts->affected_area,
                'latitude' => (float) $ts->latitude,
                'longitude' => (float) $ts->longitude,
                'data' => [
                    'status' => $ts->status,
                    'affected_area' => $ts->affected_area,
                    'alert_time' => $ts->alert_time?->toISOString(),
                    'magnitude' => $ts->magnitude,
                ],
            ]);

        return response()->json([
            'success' => true,
            'data' => [
                'weather' => $weatherMarkers,
                'earthquakes' => $earthquakeMarkers,
                'tsunamis' => $tsunamiMarkers,
            ],
        ]);
    }
}
