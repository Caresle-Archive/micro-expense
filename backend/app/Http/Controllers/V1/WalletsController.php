<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\WalletRequest;
use App\Models\Wallet;
use App\Services\DBCacheService;
use Auth;
use Illuminate\Http\Request;

class WalletsController extends Controller
{
    protected static $cache_key = 'wallets';

    public function __construct(protected DBCacheService $db_cache) {}

    public function index()
    {
        $user_id = Auth::user()->id;
        $has_key = $this->db_cache->get(self::$cache_key . $user_id);

        if (isset($has_key))
            return response()->json(json_decode($has_key), 200, ['X-Cache' => 'Redis']);

        $wallets = Wallet::orderBy('name')->where('user_id', $user_id)->get();
        $this->db_cache->set(self::$cache_key . "user_id", json_encode($wallets));
        return response()->json($wallets);
    }

    public function store(WalletRequest $request)
    {
        $validated = $request->validated();
        $user_id = Auth::user()->id;
        $validated["user_id"] = $user_id;

        Wallet::create($validated);
        $this->db_cache->delete(self::$cache_key . $user_id);
        return response()->json($validated);
    }

    public function update(WalletRequest $request, Wallet $wallet)
    {
        $validated = $request->validated();
        $user_id = Auth::user()->id;
        Wallet::where('id', $wallet->id)->where('user_id', $user_id)->update($validated);
        $this->db_cache->delete(self::$cache_key . $user_id);

        return response()->json($validated);
    }

    public function destroy(Wallet $wallet)
    {
        $user_id = Auth::user()->id;
        $wallet->delete();
        $this->db_cache->delete(self::$cache_key . $user_id);

        return response()->json("deleted");
    }
}
