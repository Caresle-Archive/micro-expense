<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ExpenseRequest;
use App\Http\Resources\ExpenseResource;
use App\Models\Expense;
use App\Services\DBCacheService;
use Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Storage;

class ExpenseController extends Controller
{
    protected static $cache_key = 'expenses';

    public function __construct(protected DBCacheService $db_cache)
    {
    }

    public function index(Request $request)
    {
        $user_id = Auth::user()->id;

        $has_key = $this->db_cache->get(self::$cache_key . $user_id);

        if (isset($has_key))
            return response()->json(ExpenseResource::collection(json_decode($has_key)), 200, ['X-Cache' => 'Redis']);

        $expenses = Expense::with(['category', 'wallet', 'currency_data'])
            ->orderByDesc('stamp')
            ->orderBy('description')
            ->where('user_id', $user_id)
            ->limit(100)->get();
        $expenses = Expense::with(['category', 'wallet', 'currency_data'])
            ->orderByDesc('stamp')
            ->orderBy('description')
            ->where('user_id', $user_id)
            ->limit(100)->get();

        $this->db_cache->set(self::$cache_key . $user_id, json_encode($expenses));
        return response()->json(ExpenseResource::collection($expenses));
    }

    public function store(ExpenseRequest $request)
    {
        try {
            $validated = $request->validated();
            $user_id = Auth::user()->id;

            if (isset($validated['file'])) {
                $image_data = base64_decode($validated['file']);
                $file_name = uniqid() . ".png";
                $file_path = $file_name;
                $validated['file_path'] = $file_name;
                Storage::disk('public')->put($file_path, $image_data);

            }

            $validated['dollar_price'] = -1;
            $validated['user_id'] = $user_id;
            $created = Expense::create($validated);

            $this->db_cache->delete(self::$cache_key . $user_id);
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
            $user_id = Auth::user()->id;

            if (isset($validated['file'])) {
                $image_data = base64_decode($validated['file']);
                $file_name = uniqid() . ".png";
                $file_path = "upload/$file_name";
                $validated['file_path'] = $file_name;
                Storage::disk('public')->put($file_path, $image_data);
            }

            Expense::where('id', $expense->id)->update($validated);

            $validated["id"] = $expense->id;
            $this->db_cache->delete(self::$cache_key . $user_id);

            // return response()->json(new ExpenseResource((object)$validated));
            return response()->json("ok");
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    public function destroy(Expense $expense)
    {
        $user_id = Auth::user()->id;

        $expense->delete();
        $this->db_cache->delete(self::$cache_key . $user_id);
        // return new ExpenseResource($expense);
        return response()->json("ok");
    }
}
