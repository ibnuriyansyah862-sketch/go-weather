<?php

namespace Database\Seeders;

use App\Models\Location;
use Illuminate\Database\Seeder;

class LocationSeeder extends Seeder
{
    public function run(): void
    {
        $locations = [
            ['name' => 'Jakarta', 'province' => 'DKI Jakarta', 'city' => 'Jakarta', 'latitude' => -6.2088, 'longitude' => 106.8456],
            ['name' => 'Surabaya', 'province' => 'Jawa Timur', 'city' => 'Surabaya', 'latitude' => -7.2575, 'longitude' => 112.7521],
            ['name' => 'Bandung', 'province' => 'Jawa Barat', 'city' => 'Bandung', 'latitude' => -6.9175, 'longitude' => 107.6191],
            ['name' => 'Medan', 'province' => 'Sumatera Utara', 'city' => 'Medan', 'latitude' => 3.5952, 'longitude' => 98.6722],
            ['name' => 'Semarang', 'province' => 'Jawa Tengah', 'city' => 'Semarang', 'latitude' => -6.9932, 'longitude' => 110.4203],
            ['name' => 'Makassar', 'province' => 'Sulawesi Selatan', 'city' => 'Makassar', 'latitude' => -5.1477, 'longitude' => 119.4327],
            ['name' => 'Denpasar', 'province' => 'Bali', 'city' => 'Denpasar', 'latitude' => -8.6705, 'longitude' => 115.2126],
            ['name' => 'Yogyakarta', 'province' => 'DI Yogyakarta', 'city' => 'Yogyakarta', 'latitude' => -7.7956, 'longitude' => 110.3695],
            ['name' => 'Palembang', 'province' => 'Sumatera Selatan', 'city' => 'Palembang', 'latitude' => -2.9761, 'longitude' => 104.7754],
            ['name' => 'Pontianak', 'province' => 'Kalimantan Barat', 'city' => 'Pontianak', 'latitude' => -0.0263, 'longitude' => 109.3425],
            ['name' => 'Manado', 'province' => 'Sulawesi Utara', 'city' => 'Manado', 'latitude' => 1.4748, 'longitude' => 124.8421],
            ['name' => 'Jayapura', 'province' => 'Papua', 'city' => 'Jayapura', 'latitude' => -2.5916, 'longitude' => 140.6690],
            ['name' => 'Padang', 'province' => 'Sumatera Barat', 'city' => 'Padang', 'latitude' => -0.9471, 'longitude' => 100.4172],
            ['name' => 'Pekanbaru', 'province' => 'Riau', 'city' => 'Pekanbaru', 'latitude' => 0.5071, 'longitude' => 101.4478],
            ['name' => 'Banjarmasin', 'province' => 'Kalimantan Selatan', 'city' => 'Banjarmasin', 'latitude' => -3.3186, 'longitude' => 114.5944],
        ];

        foreach ($locations as $location) {
            Location::updateOrCreate(
                ['name' => $location['name'], 'city' => $location['city']],
                array_merge($location, ['is_active' => true])
            );
        }
    }
}
