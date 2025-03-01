<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\CategoryRequest;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $categories = Category::orderBy('id')->get();
        return $categories;
    }

    public function store(CategoryRequest $request)
    {
        $validated = $request->validated();

        $created = Category::create($validated);

        return response()->json($created);
    }

    public function update(CategoryRequest $request, Category $category)
    {
        $validated = $request->validated();
        Category::where('id', $category->id)->update($validated);

        $validated['id'] = $category->id;
        return response()->json($validated);
    }

    public function destroy(Category $category)
    {
        $category->delete();
        return response()->json($category);
    }
}
