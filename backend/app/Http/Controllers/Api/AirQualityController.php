<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AirQualityData;
use App\Models\Location;
use App\Services\AirQualityService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AirQualityController extends Controller
{
    public function __construct(private AirQualityService $airQualityService) {}

    public function index(Request $request): JsonResponse
    {
        $query = AirQualityData::with('location')->latest('recorded_at');

        if ($request->has('location_id')) {
            $query->where('location_id', $request->location_id);
        }

        $data = $query->paginate(20);

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function current(): JsonResponse
    {
        $locations = Location::with('latestAirQuality')->where('is_active', true)->get();

        $result = $locations->map(fn($loc) => [
            'location' => [
                'id' => $loc->id,
                'name' => $loc->name,
                'province' => $loc->province,
                'city' => $loc->city,
                'latitude' => (float) $loc->latitude,
                'longitude' => (float) $loc->longitude,
            ],
            'air_quality' => $loc->latestAirQuality,
        ]);

        return response()->json(['success' => true, 'data' => $result]);
    }

    public function show(int $locationId): JsonResponse
    {
        $location = Location::findOrFail($locationId);
        $data = $this->airQualityService->fetchAndStore($location);

        return response()->json([
            'success' => true,
            'data' => [
                'location' => $location,
                'air_quality' => $data,
            ],
        ]);
    }
}
