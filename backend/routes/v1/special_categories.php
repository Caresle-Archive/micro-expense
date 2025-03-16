<?php

use App\Http\Controllers\V1\SpecialCategoryController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/special_categories', [SpecialCategoryController::class, 'index']);
    Route::post('/special_categories', [SpecialCategoryController::class, 'store']);
    Route::put('/special_categories/{special_category}', [SpecialCategoryController::class, 'update']);
    Route::delete('/special_categories/{special_category}', [SpecialCategoryController::class, 'destroy']);
});
