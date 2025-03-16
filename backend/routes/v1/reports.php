<?php

use App\Http\Controllers\V1\ReportController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/report', [ReportController::class, 'index']);
    Route::post('/report', [ReportController::class, 'store']);
    Route::put('/report/{report}', [ReportController::class, 'update']);
    Route::delete('/report/{report}', [ReportController::class, 'destroy']);
});