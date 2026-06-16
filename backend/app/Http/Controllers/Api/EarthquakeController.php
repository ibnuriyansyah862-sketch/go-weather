<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\EarthquakeData;
use App\Services\BmkgService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EarthquakeController extends Controller
{
    public function __construct(private BmkgService $bmkgService) {}

    public function index(Request $request): JsonResponse
    {
        $query = EarthquakeData::orderByDesc('occurred_at');

        if ($request->has('days')) {
            $query->where('occurred_at', '>=', now()->subDays((int) $request->days));
        }

        if ($request->has('min_magnitude')) {
            $query->where('magnitude', '>=', $request->min_magnitude);
        }

        $data = $query->paginate(20);

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function latest(): JsonResponse
    {
        // Fetch fresh from BMKG and sync
        $earthquakes = $this->bmkgService->fetchEarthquakes();

        return response()->json([
            'success' => true,
            'data' => $earthquakes,
            'count' => count($earthquakes),
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $earthquake = EarthquakeData::findOrFail($id);
        return response()->json(['success' => true, 'data' => $earthquake]);
    }

    public function recent(): JsonResponse
    {
        $data = EarthquakeData::where('occurred_at', '>=', now()->subDays(7))
            ->orderByDesc('occurred_at')
            ->limit(15)
            ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }
}
