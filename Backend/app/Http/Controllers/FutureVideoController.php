<?php

namespace App\Http\Controllers;

use App\Services\FutureVideoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FutureVideoController extends Controller
{
    public function __invoke(Request $request, FutureVideoService $futureVideoService): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'dob' => ['required', 'regex:/^\d{1,2}-\d{1,2}-\d{4}\s+\d{1,2}:\d{2}$/'],
            'placeOfBirth' => ['required', 'string', 'max:180'],
            'currentAge' => ['nullable', 'integer', 'between:1,120'],
            'currentLaknam' => ['required', 'string', 'max:40'],
            'rasi' => ['required', 'string', 'max:40'],
            'nakshatra' => ['required', 'string', 'max:80'],
            'dashaPeriods' => ['required', 'array', 'min:1'],
            'dashaPeriods.*.currentDasha' => ['required', 'string', 'max:40'],
            'dashaPeriods.*.position' => ['required', 'integer', 'between:1,12'],
            'dashaPeriods.*.startDateTime' => ['required', 'regex:/^\d{1,2}-\d{1,2}-\d{4}\s+\d{1,2}:\d{2}$/'],
            'dashaPeriods.*.endDateTime' => ['required', 'regex:/^\d{1,2}-\d{1,2}-\d{4}\s+\d{1,2}:\d{2}$/'],
        ]);

        return response()->json([
            'success' => true,
            'data' => $futureVideoService->build($validated),
        ]);
    }
}
