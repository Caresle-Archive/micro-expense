<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ExpenseRequest;
use App\Http\Resources\ExpenseResource;
use App\Models\Expense;
use Illuminate\Http\Request;
use Storage;

class ExpenseController extends Controller
{
    public function index(Request $request)
    {
        $expenses = Expense::with('category')
            ->orderByDesc('stamp')
            ->orderBy('description')
            ->limit(100)->get();
        return ExpenseResource::collection($expenses);
    }

    public function store(ExpenseRequest $request)
    {
        try {
            $validated = $request->validated();

            if (isset($validated['file'])) {
                $image_data = base64_decode($validated['file']);
                $file_name = uniqid() . ".png";
                $file_path = "upload/$file_name";
                $validated['file_path'] = $file_name;
                Storage::disk('public')->put($file_path, $image_data);

            }

            $validated['dollar_price'] = -1;

            $created = Expense::create($validated);

            // return response()->json(new ExpenseResource((object)$created));
            return response()->json("ok");

        } catch (\Exception $e) {
            return response()->json(['error' => 'upload failed'], 400);
        }
    }

    public function update(ExpenseRequest $request, Expense $expense)
    {
        try {
            $validated = $request->validated();

            if (isset($validated['file'])) {
                $image_data = base64_decode($validated['file']);
                $file_name = uniqid() . ".png";
                $file_path = "upload/$file_name";
                $validated['file_path'] = $file_name;
                Storage::disk('public')->put($file_path, $image_data);
            }

            Expense::where('id', $expense->id)->update($validated);

            $validated["id"] = $expense->id;

            // return response()->json(new ExpenseResource((object)$validated));
            return response()->json("ok");
        } catch (\Exception $e) {
            return response()->json(['error' => 'upload failed'], 400);
        }
    }

    public function destroy(Expense $expense)
    {
        $expense->delete();
        // return new ExpenseResource($expense);
        return response()->json("ok");
    }
}
