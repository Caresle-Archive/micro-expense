<?php

use App\Http\Controllers\V1\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/home', [HomeController::class, 'index'])->middleware('auth:sanctum');
