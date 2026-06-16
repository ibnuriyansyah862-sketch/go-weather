<?php

namespace App\Services;

use App\Models\Location;
use App\Models\WeatherData;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class WeatherService
{
    private string $apiKey;
    private string $baseUrl = 'https://api.openweathermap.org/data/2.5';

    public function __construct()
    {
        $this->apiKey = config('services.openweather.key', '');
    }

    public function fetchAndStore(Location $location): WeatherData
    {
        if (empty($this->apiKey) || $this->apiKey === 'your_openweather_api_key_here') {
            return $this->getMockWeatherData($location);
        }

        try {
            $response = Http::timeout(10)->get("{$this->baseUrl}/weather", [
                'lat' => $location->latitude,
                'lon' => $location->longitude,
                'appid' => $this->apiKey,
                'units' => 'metric',
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return WeatherData::create([
                    'location_id' => $location->id,
                    'temperature' => $data['main']['temp'],
                    'feels_like' => $data['main']['feels_like'],
                    'humidity' => $data['main']['humidity'],
                    'wind_speed' => $data['wind']['speed'],
                    'wind_direction' => $data['wind']['deg'] ?? null,
                    'condition' => $data['weather'][0]['description'] ?? null,
                    'icon' => $data['weather'][0]['icon'] ?? null,
                    'visibility' => $data['visibility'] ?? null,
                    'pressure' => $data['main']['pressure'] ?? null,
                    'recorded_at' => Carbon::now(),
                ]);
            }
        } catch (\Exception $e) {
            Log::error('Weather API error: ' . $e->getMessage());
        }

        return $this->getMockWeatherData($location);
    }

    private function getMockWeatherData(Location $location): WeatherData
    {
        // Return latest stored or create mock
        $existing = WeatherData::where('location_id', $location->id)->latest('recorded_at')->first();
        if ($existing) {
            return $existing;
        }

        return WeatherData::create([
            'location_id' => $location->id,
            'temperature' => rand(24, 35),
            'feels_like' => rand(26, 38),
            'humidity' => rand(60, 90),
            'wind_speed' => round(rand(5, 25) / 10, 1),
            'wind_direction' => 'N',
            'condition' => 'Partly Cloudy',
            'icon' => '02d',
            'visibility' => 10000,
            'pressure' => rand(1010, 1020),
            'recorded_at' => Carbon::now(),
        ]);
    }
}
