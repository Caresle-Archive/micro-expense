<?php

use App\Models\BudgetAlert;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/budget_alert', [BudgetAlert::class, 'index']);
    Route::post('/budget_alert', [BudgetAlert::class, 'store']);
    Route::put('/budget_alert/{budget_alert}', [BudgetAlert::class, 'update']);
    Route::delete('/budget_alert/{budget_alert}', [BudgetAlert::class, 'destroy']);
});
