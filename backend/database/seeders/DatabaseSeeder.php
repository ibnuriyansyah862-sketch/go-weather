<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create admin user
        User::updateOrCreate(
            ['email' => 'admin@monitor.id'],
            [
                'name' => 'Administrator',
                'email' => 'admin@monitor.id',
                'password' => Hash::make('password'),
            ]
        );

        $this->call([
            LocationSeeder::class,
            WeatherSeeder::class,
            EarthquakeSeeder::class,
            TsunamiSeeder::class,
        ]);
    }
}
