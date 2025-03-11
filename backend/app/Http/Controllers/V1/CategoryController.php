<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\CategoryRequest;
use App\Models\Category;
use App\Services\DBCacheService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redis;

class CategoryController extends Controller
{
    public static $cache_key = "categories";

    public function __construct(protected DBCacheService $db_cache) {}

    public function index(Request $request)
    {
        $cache_data = Redis::get('categories');
        if (isset($cache_data)) {
            return json_decode($cache_data);
        }

        $categories = Category::orderBy('name')->get();
        Redis::set('categories', json_encode($categories));
        return $categories;
    }

    public function store(CategoryRequest $request)
    {
        $validated = $request->validated();

        $created = Category::create($validated);
        Redis::del('categories');
        return response()->json($created);
    }

    public function update(CategoryRequest $request, Category $category)
    {
        $validated = $request->validated();
        Category::where('id', $category->id)->update($validated);

        $validated['id'] = $category->id;
        Redis::del('categories');

        return response()->json($validated);
    }

    public function destroy(Category $category)
    {
        $category->delete();
        Redis::del('categories');

        return response()->json($category);
    }
}
