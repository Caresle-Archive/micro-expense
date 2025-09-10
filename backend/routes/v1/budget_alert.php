<?php

use App\Http\Controllers\BudgetAlertController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/budget_alert', [BudgetAlertController::class, 'index']);
    Route::post('/budget_alert', [BudgetAlertController::class, 'store']);
    Route::put('/budget_alert/{budget_alert}', [BudgetAlertController::class, 'update']);
    Route::delete('/budget_alert/{budget_alert}', [BudgetAlertController::class, 'destroy']);
});
