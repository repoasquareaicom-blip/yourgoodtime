<?php

use App\Http\Controllers\AuthOtpController;
use App\Http\Controllers\PastVideoController;
use App\Http\Controllers\FutureVideoController;
use App\Http\Controllers\PastPredictionStatusController;
use Illuminate\Support\Facades\Route;

Route::post('/pastvideo', PastVideoController::class);
Route::post('/futurevideo', FutureVideoController::class);

Route::post('/auth/otp/request', [AuthOtpController::class, 'requestOtp']);
Route::post('/auth/otp/verify', [AuthOtpController::class, 'verifyOtp']);

Route::get('/past-predictions/latest', [PastPredictionStatusController::class, 'latest']);
Route::get('/past-predictions/{prediction}/status', [PastPredictionStatusController::class, 'show']);
