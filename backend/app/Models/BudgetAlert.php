<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BudgetAlert extends Model
{
    protected $table = "budget_alerts";

    protected $fillable = ['name', 'limit_amount', 'user_id'];

    public $timestamps = false;


}
