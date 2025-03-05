<?php

namespace App\Services;

use Illuminate\Support\Facades\Redis;

class DBCacheService
{
    public function get(string $key)
    {
        return Redis::get($key);
    }

    public function set(string $key, mixed $value)
    {
        Redis::set($key, $value);
    }

    public function delete(string $key)
    {
        Redis::del($key);
    }
}
