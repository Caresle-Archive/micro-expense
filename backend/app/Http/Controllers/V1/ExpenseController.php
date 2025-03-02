<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ExpenseRequest;
use App\Http\Resources\ExpenseResource;
use App\Models\Expense;
use Illuminate\Http\Request;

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
        $validated = $request->validated();

        $validated['dollar_price'] = -1;
        $created = Expense::create($validated);

        // return response()->json(new ExpenseResource((object)$created));
        return response()->json("ok");
    }

    public function update(ExpenseRequest $request, Expense $expense)
    {
        $validated = $request->validated();

        Expense::where('id', $expense->id)->update($validated);

        $validated["id"] = $expense->id;

        // return response()->json(new ExpenseResource((object)$validated));
        return response()->json("ok");
    }

    public function destroy(Expense $expense)
    {
        $expense->delete();
        // return new ExpenseResource($expense);
        return response()->json("ok");
    }
}
