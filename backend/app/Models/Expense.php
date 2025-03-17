<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Expense extends Model
{
    public $table = 'expenses';

    protected $fillable = [
        'description',
        'category_id',
        'amount',
        'currency',
        'notes',
        'dollar_price',
        'stamp',
        'file_path',
        'user_id'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
