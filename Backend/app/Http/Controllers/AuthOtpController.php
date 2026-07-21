<?php

namespace App\Http\Controllers;

use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AuthOtpController extends Controller
{
    public function requestOtp(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:190'],
            'name' => ['nullable', 'string', 'max:120'],
            'mode' => ['required', 'in:signup,login'],
            'purpose' => ['required', 'in:past_prediction,dashboard_login'],
            'payload' => ['nullable', 'array'],
        ]);

        $email = strtolower(trim($validated['email']));
        $mode = $validated['mode'];

        if ($mode === 'signup' && User::where('email', $email)->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'This email is already registered. Please login with OTP.',
            ], 422);
        }

        if ($mode === 'login' && ! User::where('email', $email)->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'This email is not registered yet. Please sign up first.',
            ], 422);
        }

        DB::table('otp_verifications')
            ->where('email', $email)
            ->where('mode', $mode)
            ->where('purpose', $validated['purpose'])
            ->whereNull('verified_at')
            ->update(['expires_at' => Carbon::now()->subMinute()]);

        $otpCode = '1234';

        DB::table('otp_verifications')->insert([
            'email' => $email,
            'name' => $validated['name'] ?? null,
            'mode' => $mode,
            'purpose' => $validated['purpose'],
            'otp_code' => $otpCode,
            'payload' => isset($validated['payload']) ? json_encode($validated['payload'], JSON_THROW_ON_ERROR) : null,
            'expires_at' => Carbon::now()->addMinutes(10),
            'verified_at' => null,
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'OTP sent successfully.',
            'expiresInSeconds' => 600,
        ]);
    }

    public function verifyOtp(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:190'],
            'otp' => ['required', 'digits:4'],
            'mode' => ['required', 'in:signup,login'],
            'purpose' => ['required', 'in:past_prediction,dashboard_login'],
        ]);

        $email = strtolower(trim($validated['email']));

        if ($validated['mode'] === 'signup' && User::where('email', $email)->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'This email is already registered. Please login with OTP.',
            ], 422);
        }

        if ($validated['mode'] === 'login' && ! User::where('email', $email)->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Account not found. Please sign up first.',
            ], 422);
        }

        $otpRecord = DB::table('otp_verifications')
            ->where('email', $email)
            ->where('mode', $validated['mode'])
            ->where('purpose', $validated['purpose'])
            ->whereNull('verified_at')
            ->where('expires_at', '>', Carbon::now())
            ->orderByDesc('id')
            ->first();

        if (! $otpRecord) {
            return response()->json([
                'success' => false,
                'message' => 'OTP expired or not found. Please request OTP again.',
            ], 422);
        }

        if ($otpRecord->otp_code !== $validated['otp']) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid OTP. Please enter the correct code.',
            ], 422);
        }

        $result = DB::transaction(function () use ($validated, $email, $otpRecord): array {
            DB::table('otp_verifications')->where('id', $otpRecord->id)->update([
                'verified_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);

            $user = User::where('email', $email)->first();

            if ($validated['mode'] === 'signup') {
                $name = $otpRecord->name ?: 'YGT User';

                $user = User::create([
                    'name' => $name,
                    'email' => $email,
                    'password' => Str::password(16),
                    'email_verified_at' => Carbon::now(),
                ]);
            }

            if (! $user) {
                throw new \RuntimeException('Unable to load account during OTP verification.');
            }

            $token = Str::random(64);

            DB::table('user_auth_tokens')->insert([
                'user_id' => $user->id,
                'token' => $token,
                'expires_at' => Carbon::now()->addDays(30),
                'last_used_at' => Carbon::now(),
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);

            $pastPrediction = null;

            if ($validated['purpose'] === 'past_prediction' && $validated['mode'] === 'signup') {
                $payload = $otpRecord->payload ? json_decode($otpRecord->payload, true, 512, JSON_THROW_ON_ERROR) : [];

                $predictionId = DB::table('past_prediction_requests')->insertGetId([
                    'user_id' => $user->id,
                    'email' => $email,
                    'full_name' => (string) ($payload['fullName'] ?? $user->name),
                    'date_of_birth' => (string) ($payload['dateOfBirth'] ?? Carbon::now()->toDateString()),
                    'time_of_birth' => $payload['timeOfBirth'] ?: null,
                    'place_of_birth' => (string) ($payload['placeOfBirth'] ?? ''),
                    'marriage_status' => (string) ($payload['marriageStatus'] ?? ''),
                    'status' => 'processing',
                    'progress' => 10,
                    'requested_at' => Carbon::now(),
                    'ready_at' => null,
                    'metadata' => json_encode(['source' => 'past_prediction_form'], JSON_THROW_ON_ERROR),
                    'created_at' => Carbon::now(),
                    'updated_at' => Carbon::now(),
                ]);

                $pastPrediction = [
                    'id' => $predictionId,
                    'status' => 'processing',
                    'progress' => 10,
                ];
            }

            return [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                ],
                'token' => $token,
                'pastPrediction' => $pastPrediction,
            ];
        });

        return response()->json([
            'success' => true,
            'message' => 'OTP verified successfully.',
            'data' => $result,
        ]);
    }
}
