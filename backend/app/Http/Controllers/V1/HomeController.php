<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use Auth;
use DB;

class HomeController extends Controller
{
    public function index()
    {
        $user_id = Auth::user()->id;
        $data = DB::select("select f_get_expenses_report(?) report", [$user_id]);
        $json = (object)$data[0];
        $data_to_send = json_decode($json->report);
        $data_to_send->general_totals = $data_to_send->general_totals[0];

        return response()->json($data_to_send);
    }
}
