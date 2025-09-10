<?php

namespace App\Http\Controllers;

use App\Http\Requests\BudgetAlertRequest;
use App\Http\Resources\BudgetAlertResource;
use App\Models\BudgetAlert;
use Illuminate\Support\Facades\Auth;

class BudgetAlertController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $budgets = BudgetAlert::query()->orderByDesc("limit_amount")->get();

        return response()->json(BudgetAlertResource::collection($budgets));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(BudgetAlertRequest $request)
    {
        $validated = $request->validated();
        $user_id = Auth::user()->id;
        $validated["user_id"] = $user_id;

        BudgetAlert::create($validated);

        return response()->json("ok");
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(BudgetAlertRequest $request, BudgetAlert $budgetAlert)
    {
        $user_id = Auth::user()->id;

        if ($budgetAlert->user_id !== $user_id) {
            return response()->json("Unauthorized", 403);
        }

        $validated = $request->validated();
        $budgetAlert->update($validated);

        return response()->json("ok");
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BudgetAlert $budgetAlert)
    {
        $budgetAlert->delete();

        return response()->json("ok");
    }
}
