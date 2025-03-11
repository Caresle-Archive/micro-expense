<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\SpecialCategoryRequest;
use App\Models\SpecialCategory;
use App\Services\DBCacheService;

class SpecialCategoryController extends Controller
{
    public static $cache_key = "special_categories";

    public function __construct(protected DBCacheService $db_cache) {}

    public function index()
    {
        $has_key = $this->db_cache->get(self::$cache_key);

        if (isset($has_key))
            return response()->json(json_decode($has_key), 200, ['X-Cache' => 'Redis']);

        $special_categories = SpecialCategory::orderBy('name')->get();
        $this->db_cache->set(self::$cache_key, json_encode($special_categories));
        return response()->json($special_categories);
    }

    public function store(SpecialCategoryRequest $request)
    {
        $validated = $request->validated();

        SpecialCategory::create($validated);

        $this->db_cache->delete(self::$cache_key);

        return response()->json("ok");
    }

    public function update(SpecialCategoryRequest $request, SpecialCategory $special_category)
    {
        $validated = $request->validated();
        SpecialCategory::where('id', $special_category->id)->update($validated);

        $this->db_cache->delete(self::$cache_key);
        return response()->json("ok");
    }

    public function destroy(SpecialCategory $special_category)
    {
        $special_category->delete();
        $this->db_cache->delete(self::$cache_key);
        return response()->json("ok");
    }
}
