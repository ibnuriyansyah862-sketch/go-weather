<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TsunamiAlert;
use App\Services\BmkgService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TsunamiController extends Controller
{
    public function __construct(private BmkgService $bmkgService) {}

    public function index(Request $request): JsonResponse
    {
        $query = TsunamiAlert::orderByDesc('alert_time');

        if ($request->boolean('active_only')) {
            $query->where('is_active', true);
        }

        $data = $query->paginate(20);

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function active(): JsonResponse
    {
        $data = TsunamiAlert::where('is_active', true)
            ->orderByDesc('alert_time')
            ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function latest(): JsonResponse
    {
        $alerts = $this->bmkgService->fetchTsunamiAlerts();

        return response()->json([
            'success' => true,
            'data' => $alerts,
            'count' => count($alerts),
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $alert = TsunamiAlert::findOrFail($id);
        return response()->json(['success' => true, 'data' => $alert]);
    }

    public function history(): JsonResponse
    {
        $data = TsunamiAlert::orderByDesc('alert_time')
            ->limit(50)
            ->get();

        return response()->json(['success' => true, 'data' => $data]);
    }
}
