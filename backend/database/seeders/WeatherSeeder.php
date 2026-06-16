<?php

namespace Database\Seeders;

use App\Models\AirQualityData;
use App\Models\Location;
use App\Models\WeatherData;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class WeatherSeeder extends Seeder
{
    public function run(): void
    {
        $locations = Location::all();

        $weatherConditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Heavy Rain', 'Thunderstorm'];

        foreach ($locations as $location) {
            // Create weather data
            WeatherData::create([
                'location_id' => $location->id,
                'temperature' => rand(24, 35),
                'feels_like' => rand(26, 38),
                'humidity' => rand(60, 92),
                'wind_speed' => round(rand(5, 30) / 10, 1),
                'wind_direction' => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][rand(0, 7)],
                'condition' => $weatherConditions[rand(0, count($weatherConditions) - 1)],
                'icon' => '02d',
                'visibility' => rand(5000, 10000),
                'pressure' => rand(1009, 1020),
                'recorded_at' => Carbon::now(),
            ]);

            // Create air quality data
            $aqi = rand(35, 150);
            AirQualityData::create([
                'location_id' => $location->id,
                'aqi' => $aqi,
                'category' => AirQualityData::getCategory($aqi),
                'pm25' => round(rand(5, 55), 1),
                'pm10' => round(rand(10, 90), 1),
                'co' => round(rand(200, 800) / 10, 1),
                'no2' => round(rand(5, 60) / 10, 1),
                'so2' => round(rand(2, 25) / 10, 1),
                'o3' => round(rand(20, 90) / 10, 1),
                'recorded_at' => Carbon::now(),
            ]);
        }
    }
}
