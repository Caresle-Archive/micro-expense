<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\WalletRequest;
use App\Models\Wallet;
use App\Services\DBCacheService;
use Illuminate\Http\Request;

class WalletsController extends Controller
{
    protected static $cache_key = 'wallets';

    public function __construct(protected DBCacheService $db_cache) {}

    public function index()
    {
        $has_key = $this->db_cache->get(self::$cache_key);
        if (isset($has_key))
            return response()->json(json_decode($has_key), 200, ['X-Cache' => 'Redis']);

        $wallets = Wallet::orderBy('name')->get();
        $this->db_cache->set(self::$cache_key, json_encode($wallets));
        return response()->json($wallets);
    }

    public function store(WalletRequest $request)
    {
        $validated = $request->validated();

        Wallet::create($validated);
        $this->db_cache->delete(self::$cache_key);
        return response()->json($validated);
    }

    public function update(WalletRequest $request, Wallet $wallet)
    {
        $validated = $request->validated();

        Wallet::where('id', $wallet->id)->update($validated);
        $this->db_cache->delete(self::$cache_key);

        return response()->json($validated);
    }

    public function destroy(Wallet $wallet)
    {
        $wallet->delete();
        $this->db_cache->delete(self::$cache_key);

        return response()->json("deleted");
    }
}
