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
        'user_id',
        'wallet_id',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id', 'id');
    }

    public function wallet()
    {
        return $this->belongsTo(Wallet::class, 'wallet_id', 'id');
    }

    public function currency_data()
    {
        return $this->belongsTo(Currency::class, 'currency', 'id');
    }
}
