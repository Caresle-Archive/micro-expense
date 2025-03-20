<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Wallet extends Model
{
    public $table = 'wallets';

    protected $fillable = [
        'name',
        'user_id',
        'enabled',
        'currency_id',
        'limit_per_month',
        'take_for_balance',
        'credit_card',
        'credit_limit',
        'cut_off_day'
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id', 'user_id');
    }
}
