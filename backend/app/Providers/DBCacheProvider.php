<?php

namespace App\Providers;

use App\Services\DBCacheService;
use Illuminate\Support\ServiceProvider;

class DBCacheProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->singleton(DBCacheService::class, function ($app) {
            return new DBCacheService();
        });
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
