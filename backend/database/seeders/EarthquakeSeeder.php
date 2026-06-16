<?php

namespace Database\Seeders;

use App\Models\EarthquakeData;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class EarthquakeSeeder extends Seeder
{
    public function run(): void
    {
        $earthquakes = [
            ['magnitude' => 5.2, 'depth' => 10, 'latitude' => -8.45, 'longitude' => 115.12, 'location' => '15 km Barat Daya Karangasem, Bali', 'region' => 'Bali', 'occurred_at' => Carbon::now()->subHours(2)],
            ['magnitude' => 4.8, 'depth' => 35, 'latitude' => -6.89, 'longitude' => 107.23, 'location' => '20 km Utara Bandung, Jawa Barat', 'region' => 'Jawa Barat', 'occurred_at' => Carbon::now()->subHours(8)],
            ['magnitude' => 6.1, 'depth' => 15, 'latitude' => -2.98, 'longitude' => 120.45, 'location' => '30 km Tenggara Palu, Sulawesi Tengah', 'region' => 'Sulawesi Tengah', 'has_tsunami_potential' => true, 'occurred_at' => Carbon::now()->subDay()],
            ['magnitude' => 4.2, 'depth' => 60, 'latitude' => -7.56, 'longitude' => 111.34, 'location' => '25 km Timur Laut Nganjuk, Jawa Timur', 'region' => 'Jawa Timur', 'occurred_at' => Carbon::now()->subDays(2)],
            ['magnitude' => 5.7, 'depth' => 20, 'latitude' => 0.89, 'longitude' => 127.23, 'location' => '50 km Barat Ternate, Maluku Utara', 'region' => 'Maluku Utara', 'occurred_at' => Carbon::now()->subDays(3)],
            ['magnitude' => 3.9, 'depth' => 45, 'latitude' => -8.95, 'longitude' => 121.67, 'location' => '15 km Selatan Maumere, NTT', 'region' => 'NTT', 'occurred_at' => Carbon::now()->subDays(4)],
            ['magnitude' => 5.5, 'depth' => 12, 'latitude' => 1.23, 'longitude' => 98.67, 'location' => '40 km Barat Laut Nias, Sumatera Utara', 'region' => 'Sumatera Utara', 'occurred_at' => Carbon::now()->subDays(5)],
            ['magnitude' => 4.4, 'depth' => 30, 'latitude' => -5.67, 'longitude' => 134.89, 'location' => '60 km Timur Laut Saumlaki, Maluku', 'region' => 'Maluku', 'occurred_at' => Carbon::now()->subDays(6)],
            ['magnitude' => 6.8, 'depth' => 8, 'latitude' => -4.23, 'longitude' => 102.45, 'location' => '80 km Barat Daya Bengkulu', 'region' => 'Bengkulu', 'has_tsunami_potential' => true, 'occurred_at' => Carbon::now()->subDays(10)],
            ['magnitude' => 4.1, 'depth' => 55, 'latitude' => -9.45, 'longitude' => 119.23, 'location' => '35 km Timur Bima, NTB', 'region' => 'NTB', 'occurred_at' => Carbon::now()->subDays(12)],
        ];

        foreach ($earthquakes as $i => $quake) {
            EarthquakeData::updateOrCreate(
                ['event_id' => 'seed_' . ($i + 1)],
                array_merge([
                    'source' => 'BMKG',
                    'has_tsunami_potential' => false,
                    'event_id' => 'seed_' . ($i + 1),
                ], $quake)
            );
        }
    }
}
