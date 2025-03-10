<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ReportRequest;
use App\Models\Report;
use App\Services\DBCacheService;

class ReportController extends Controller
{
    public static $cache_key = "reports";

    public function __construct(protected DBCacheService $db_cache) {}

    public function index()
    {
        $has_key = $this->db_cache->get(self::$cache_key);

        if (isset($has_key))
            return response()->json(json_decode($has_key), 200, ['X-Cache' => 'Redis']);

        $reports = Report::orderBy('id', 'desc')->get();
        $this->db_cache->set(self::$cache_key, json_encode($reports));

        return response()->json($reports);
    }

    public function store(ReportRequest $request)
    {
        $validated = $request->validated();

        Report::create($validated);
        $this->db_cache->delete(self::$cache_key);
        return response()->json("ok");
    }

    public function update(ReportRequest $request, Report $report)
    {
        $validated = $request->validated();

        Report::where('id', $report->id)->update($validated);

        $validated["id"] = $report->id;
        $this->db_cache->delete(self::$cache_key);
        return response()->json("ok");
    }

    public function destroy(Report $report)
    {
        $report->delete();
        $this->db_cache->delete(self::$cache_key);
        return response()->json("ok");
    }
}
