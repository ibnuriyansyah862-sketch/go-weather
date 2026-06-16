<?php

namespace App\Services;

use App\Models\AirQualityData;
use App\Models\Location;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class AirQualityService
{
    private string $apiKey;
    private string $baseUrl = 'https://api.openweathermap.org/data/2.5';

    public function __construct()
    {
        $this->apiKey = config('services.openweather.key', '');
    }

    public function fetchAndStore(Location $location): AirQualityData
    {
        if (empty($this->apiKey) || $this->apiKey === 'your_openweather_api_key_here') {
            return $this->getMockAirQualityData($location);
        }

        try {
            $response = Http::timeout(10)->get("{$this->baseUrl}/air_pollution", [
                'lat' => $location->latitude,
                'lon' => $location->longitude,
                'appid' => $this->apiKey,
            ]);

            if ($response->successful()) {
                $data = $response->json();
                $components = $data['list'][0]['components'] ?? [];
                $aqiIndex = $data['list'][0]['main']['aqi'] ?? 1;

                // Convert OWM AQI (1-5) to standard AQI scale
                $aqi = $this->convertAqi($aqiIndex);
                $category = AirQualityData::getCategory($aqi);

                return AirQualityData::create([
                    'location_id' => $location->id,
                    'aqi' => $aqi,
                    'category' => $category,
                    'pm25' => $components['pm2_5'] ?? null,
                    'pm10' => $components['pm10'] ?? null,
                    'co' => $components['co'] ?? null,
                    'no2' => $components['no2'] ?? null,
                    'so2' => $components['so2'] ?? null,
                    'o3' => $components['o3'] ?? null,
                    'recorded_at' => Carbon::now(),
                ]);
            }
        } catch (\Exception $e) {
            Log::error('Air quality API error: ' . $e->getMessage());
        }

        return $this->getMockAirQualityData($location);
    }

    private function convertAqi(int $owmAqi): int
    {
        // Convert OWM 1-5 scale to approximate US AQI
        return match($owmAqi) {
            1 => rand(0, 50),
            2 => rand(51, 100),
            3 => rand(101, 150),
            4 => rand(151, 200),
            5 => rand(201, 300),
            default => 50,
        };
    }

    private function getMockAirQualityData(Location $location): AirQualityData
    {
        $existing = AirQualityData::where('location_id', $location->id)->latest('recorded_at')->first();
        if ($existing) {
            return $existing;
        }

        $aqi = rand(40, 120);
        return AirQualityData::create([
            'location_id' => $location->id,
            'aqi' => $aqi,
            'category' => AirQualityData::getCategory($aqi),
            'pm25' => round(rand(5, 50) / 1, 1),
            'pm10' => round(rand(10, 80) / 1, 1),
            'co' => round(rand(200, 600) / 10, 1),
            'no2' => round(rand(5, 50) / 10, 1),
            'so2' => round(rand(2, 20) / 10, 1),
            'o3' => round(rand(20, 80) / 10, 1),
            'recorded_at' => Carbon::now(),
        ]);
    }
}
