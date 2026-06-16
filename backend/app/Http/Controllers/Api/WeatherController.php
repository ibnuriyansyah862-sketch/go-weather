<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Location;
use App\Models\WeatherData;
use App\Services\WeatherService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WeatherController extends Controller
{
    public function __construct(private WeatherService $weatherService) {}

    public function index(Request $request): JsonResponse
    {
        $query = WeatherData::with('location')->latest('recorded_at');

        if ($request->has('location_id')) {
            $query->where('location_id', $request->location_id);
        }

        $data = $query->paginate(20);

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function current(): JsonResponse
    {
        $locations = Location::with('latestWeather')->where('is_active', true)->get();

        $result = $locations->map(fn($loc) => [
            'location' => [
                'id' => $loc->id,
                'name' => $loc->name,
                'province' => $loc->province,
                'city' => $loc->city,
                'latitude' => (float) $loc->latitude,
                'longitude' => (float) $loc->longitude,
            ],
            'weather' => $loc->latestWeather,
        ]);

        return response()->json(['success' => true, 'data' => $result]);
    }

    public function show(int $locationId): JsonResponse
    {
        $location = Location::findOrFail($locationId);
        $weather = $this->weatherService->fetchAndStore($location);

        return response()->json([
            'success' => true,
            'data' => [
                'location' => $location,
                'weather' => $weather,
            ],
        ]);
    }

    public function history(int $locationId): JsonResponse
    {
        $location = Location::findOrFail($locationId);
        $data = WeatherData::where('location_id', $locationId)
            ->latest('recorded_at')
            ->limit(24)
            ->get();

        return response()->json(['success' => true, 'data' => $data, 'location' => $location]);
    }
}
