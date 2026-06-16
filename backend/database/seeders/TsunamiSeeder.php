<?php

namespace Database\Seeders;

use App\Models\TsunamiAlert;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class TsunamiSeeder extends Seeder
{
    public function run(): void
    {
        $alerts = [
            [
                'status' => 'ALL_CLEAR',
                'affected_area' => 'Pesisir Sulawesi Tengah',
                'latitude' => -0.89,
                'longitude' => 119.87,
                'magnitude' => 6.1,
                'description' => 'Peringatan tsunami telah dicabut. Situasi aman.',
                'alert_time' => Carbon::now()->subDays(15),
                'is_active' => false,
            ],
            [
                'status' => 'INFORMATION',
                'affected_area' => 'Pesisir Barat Sumatera',
                'latitude' => -3.45,
                'longitude' => 99.23,
                'magnitude' => 5.8,
                'description' => 'Informasi: Gempa terdeteksi namun tidak berpotensi tsunami.',
                'alert_time' => Carbon::now()->subDays(30),
                'is_active' => false,
            ],
        ];

        foreach ($alerts as $i => $alert) {
            TsunamiAlert::updateOrCreate(
                ['event_id' => 'seed_tsunami_' . ($i + 1)],
                array_merge(['source' => 'BMKG', 'event_id' => 'seed_tsunami_' . ($i + 1)], $alert)
            );
        }
    }
}
