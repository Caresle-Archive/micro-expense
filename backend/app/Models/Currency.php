<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Currency extends Model
{
    public $table = "currencies";

    public $timestamps = false;

    protected $fillable = [
        "name",
        "symbol",
        "is_default",
    ];

}
