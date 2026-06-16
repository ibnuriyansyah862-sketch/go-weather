<?php

namespace App\Services;

use App\Models\EarthquakeData;
use App\Models\TsunamiAlert;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class BmkgService
{
    private string $baseUrl;

    public function __construct()
    {
        $this->baseUrl = config('services.bmkg.base_url', 'https://data.bmkg.go.id');
    }

    public function fetchEarthquakes(): array
    {
        try {
            $response = Http::timeout(15)->get("{$this->baseUrl}/DataMKG/TEWS/autogempa.json");

            if ($response->successful()) {
                $data = $response->json();
                $gempaList = $data['Infogempa']['gempa'] ?? [];

                // Handle both single earthquake and array
                if (isset($gempaList['Tanggal'])) {
                    $gempaList = [$gempaList];
                }

                $results = [];
                foreach ($gempaList as $gempa) {
                    $earthquake = $this->parseAndStoreEarthquake($gempa);
                    if ($earthquake) {
                        $results[] = $earthquake;
                    }
                }
                return $results;
            }
        } catch (\Exception $e) {
            Log::error('BMKG earthquake fetch error: ' . $e->getMessage());
        }

        // Return stored data as fallback
        return EarthquakeData::orderByDesc('occurred_at')->limit(15)->get()->toArray();
    }

    private function parseAndStoreEarthquake(array $gempa): ?EarthquakeData
    {
        try {
            $dateStr = ($gempa['Tanggal'] ?? '') . ' ' . ($gempa['Jam'] ?? '');
            $occurredAt = Carbon::parse($dateStr, 'Asia/Jakarta')->setTimezone('UTC');

            $eventId = 'bmkg_' . md5($dateStr . $gempa['Lintang'] . $gempa['Bujur']);

            return EarthquakeData::updateOrCreate(
                ['event_id' => $eventId],
                [
                    'magnitude' => (float) ($gempa['Magnitude'] ?? 0),
                    'depth' => (float) str_replace(' km', '', $gempa['Kedalaman'] ?? '0'),
                    'latitude' => (float) str_replace([' LU', ' LS'], '', $gempa['Lintang'] ?? '0'),
                    'longitude' => (float) str_replace([' BT', ' BB'], '', $gempa['Bujur'] ?? '0'),
                    'location' => $gempa['Wilayah'] ?? 'Unknown',
                    'region' => $gempa['Wilayah'] ?? 'Indonesia',
                    'description' => $gempa['Keterangan'] ?? null,
                    'has_tsunami_potential' => str_contains(strtolower($gempa['Potensi'] ?? ''), 'tsunami'),
                    'source' => 'BMKG',
                    'occurred_at' => $occurredAt,
                ]
            );
        } catch (\Exception $e) {
            Log::error('Failed to parse earthquake: ' . $e->getMessage());
            return null;
        }
    }

    public function fetchTsunamiAlerts(): array
    {
        try {
            $response = Http::timeout(15)->get("{$this->baseUrl}/DataMKG/TEWS/gempadirasakan.json");

            if ($response->successful()) {
                $data = $response->json();
                $gempaList = $data['Infogempa']['gempa'] ?? [];

                if (isset($gempaList['Tanggal'])) {
                    $gempaList = [$gempaList];
                }

                // Filter potential tsunami events
                $tsunamiEvents = array_filter($gempaList, function ($gempa) {
                    return str_contains(strtolower($gempa['Potensi'] ?? ''), 'tsunami');
                });

                $results = [];
                foreach ($tsunamiEvents as $gempa) {
                    $alert = $this->parseTsunamiAlert($gempa);
                    if ($alert) {
                        $results[] = $alert;
                    }
                }

                return $results;
            }
        } catch (\Exception $e) {
            Log::error('BMKG tsunami fetch error: ' . $e->getMessage());
        }

        return TsunamiAlert::where('is_active', true)->orderByDesc('alert_time')->get()->toArray();
    }

    private function parseTsunamiAlert(array $gempa): ?TsunamiAlert
    {
        try {
            $dateStr = ($gempa['Tanggal'] ?? '') . ' ' . ($gempa['Jam'] ?? '');
            $alertTime = Carbon::parse($dateStr, 'Asia/Jakarta')->setTimezone('UTC');
            $eventId = 'bmkg_tsunami_' . md5($dateStr . $gempa['Lintang'] . $gempa['Bujur']);

            return TsunamiAlert::updateOrCreate(
                ['event_id' => $eventId],
                [
                    'status' => 'WARNING',
                    'affected_area' => $gempa['Wilayah'] ?? 'Indonesia',
                    'latitude' => (float) str_replace([' LU', ' LS'], '', $gempa['Lintang'] ?? '0'),
                    'longitude' => (float) str_replace([' BT', ' BB'], '', $gempa['Bujur'] ?? '0'),
                    'magnitude' => (float) ($gempa['Magnitude'] ?? 0),
                    'description' => $gempa['Keterangan'] ?? null,
                    'source' => 'BMKG',
                    'alert_time' => $alertTime,
                    'is_active' => true,
                ]
            );
        } catch (\Exception $e) {
            Log::error('Failed to parse tsunami alert: ' . $e->getMessage());
            return null;
        }
    }
}
