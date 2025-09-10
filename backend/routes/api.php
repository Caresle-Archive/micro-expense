<?php

use App\Http\Controllers\V1\LoginController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/', fn() => "Welcome to MICRO EXPENSE API");

Route::prefix('v1')->group(function () {
    require __DIR__ . '/v1/category.php';
    require __DIR__ . '/v1/expenses.php';
    require __DIR__ . '/v1/wallets.php';
    require __DIR__ . '/v1/home.php';
    require __DIR__ . '/v1/reports.php';
    require __DIR__ . '/v1/special_categories.php';
    require __DIR__ . '/v1/budget_alert.php';

    Route::post('/login', [LoginController::class, 'auth'])->middleware('web');
});
