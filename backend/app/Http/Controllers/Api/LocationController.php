<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Location;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class LocationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Location::query();

        if ($request->has('province')) {
            $query->where('province', 'like', '%' . $request->province . '%');
        }

        if ($request->has('city')) {
            $query->where('city', 'like', '%' . $request->city . '%');
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('province', 'like', "%{$search}%")
                  ->orWhere('city', 'like', "%{$search}%");
            });
        }

        $data = $query->where('is_active', true)->get();

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'province' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'latitude' => 'required|numeric|between:-90,90',
            'longitude' => 'required|numeric|between:-180,180',
        ]);

        $location = Location::create($validated);

        return response()->json(['success' => true, 'data' => $location], 201);
    }

    public function show(int $id): JsonResponse
    {
        $location = Location::with(['latestWeather', 'latestAirQuality'])->findOrFail($id);
        return response()->json(['success' => true, 'data' => $location]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $location = Location::findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'province' => 'sometimes|string|max:255',
            'city' => 'sometimes|string|max:255',
            'latitude' => 'sometimes|numeric|between:-90,90',
            'longitude' => 'sometimes|numeric|between:-180,180',
            'is_active' => 'sometimes|boolean',
        ]);

        $location->update($validated);

        return response()->json(['success' => true, 'data' => $location]);
    }

    public function destroy(int $id): JsonResponse
    {
        $location = Location::findOrFail($id);
        $location->delete();

        return response()->json(['success' => true, 'message' => 'Location deleted successfully']);
    }

    public function provinces(): JsonResponse
    {
        $provinces = Location::select('province')
            ->distinct()
            ->orderBy('province')
            ->pluck('province');

        return response()->json(['success' => true, 'data' => $provinces]);
    }
}
