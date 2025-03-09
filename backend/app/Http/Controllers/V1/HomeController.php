<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use DB;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index()
    {
        $data = DB::table("v_me_expenses_report")->get();
        $data_to_send = (object)$data[0];

        $data_to_send->category_breakdown = json_decode($data[0]->category_breakdown);
        $data_to_send->recent_expenses = json_decode($data[0]->recent_expenses);
        $data_to_send->general_totals = json_decode($data[0]->general_totals)[0];

        return response()->json($data_to_send);
    }
}
