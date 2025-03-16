<?php

use App\Http\Controllers\V1\WalletsController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/wallets', [WalletsController::class, 'index']);
    Route::post('/wallets', [WalletsController::class, 'store']);
    Route::put('/wallets/{wallet}', [WalletsController::class, 'update']);
    Route::delete('/wallets/{wallet}', [WalletsController::class, 'destroy']);
});
