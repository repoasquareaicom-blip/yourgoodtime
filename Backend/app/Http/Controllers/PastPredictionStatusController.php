<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PastPredictionStatusController extends Controller
{
    public function latest(Request $request): JsonResponse
    {
        $userId = $this->resolveUserIdFromToken($request);

        if (! $userId) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized request.',
            ], 401);
        }

        $prediction = DB::table('past_prediction_requests')
            ->where('user_id', $userId)
            ->orderByDesc('id')
            ->first();

        if (! $prediction) {
            return response()->json([
                'success' => true,
                'data' => null,
            ]);
        }

        $normalized = $this->normalizeProgress($prediction);

        return response()->json([
            'success' => true,
            'data' => $normalized,
        ]);
    }

    public function show(Request $request, int $prediction): JsonResponse
    {
        $userId = $this->resolveUserIdFromToken($request);

        if (! $userId) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized request.',
            ], 401);
        }

        $record = DB::table('past_prediction_requests')
            ->where('id', $prediction)
            ->where('user_id', $userId)
            ->first();

        if (! $record) {
            return response()->json([
                'success' => false,
                'message' => 'Prediction request not found.',
            ], 404);
        }

        $normalized = $this->normalizeProgress($record);

        return response()->json([
            'success' => true,
            'data' => $normalized,
        ]);
    }

    private function resolveUserIdFromToken(Request $request): ?int
    {
        $token = $request->bearerToken();

        if (! $token) {
            return null;
        }

        $tokenRow = DB::table('user_auth_tokens')
            ->where('token', $token)
            ->where(function ($query) {
                $query->whereNull('expires_at')->orWhere('expires_at', '>', Carbon::now());
            })
            ->orderByDesc('id')
            ->first();

        if (! $tokenRow) {
            return null;
        }

        DB::table('user_auth_tokens')->where('id', $tokenRow->id)->update([
            'last_used_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ]);

        return (int) $tokenRow->user_id;
    }

    private function normalizeProgress(object $record): array
    {
        $requestedAt = Carbon::parse($record->requested_at);
        $elapsedSeconds = Carbon::now()->diffInSeconds($requestedAt);
        $computedProgress = min(100, (int) (floor($elapsedSeconds / 3) * 20) + 10);
        $nextProgress = max((int) $record->progress, $computedProgress);
        $isReady = $nextProgress >= 100;
        $status = $isReady ? 'ready' : 'processing';

        if ($nextProgress !== (int) $record->progress || $status !== $record->status || ($isReady && ! $record->ready_at)) {
            DB::table('past_prediction_requests')->where('id', $record->id)->update([
                'progress' => $nextProgress,
                'status' => $status,
                'ready_at' => $isReady ? ($record->ready_at ?: Carbon::now()) : null,
                'updated_at' => Carbon::now(),
            ]);
        }

        return [
            'id' => (int) $record->id,
            'fullName' => $record->full_name,
            'dateOfBirth' => $record->date_of_birth,
            'timeOfBirth' => $record->time_of_birth,
            'placeOfBirth' => $record->place_of_birth,
            'marriageStatus' => $record->marriage_status,
            'requestedAt' => $record->requested_at,
            'status' => $status,
            'progress' => $nextProgress,
            'isReady' => $isReady,
        ];
    }
}
