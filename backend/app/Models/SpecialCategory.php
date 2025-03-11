<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SpecialCategory extends Model
{
    public $table = 'special_categories';

    public $timestamps = false;

    protected $fillable = [
        'name',
        'description',
        'icon',
        'color'
    ];
}
