<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

final class BetStake extends Model
{
    use HasFactory;
    use HasTableName;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::PUNTER_MODULE->value.'__punter_bet_stakes';

    protected $fillable = [
        'bet_id', 'stake', 'bet_type', 'odd', 'expected_win', 'stoploss'
    ];

    protected $relations = [
        'bet',
    ];

    public function bet()
    {
        return $this->belongsTo(Bet::class, 'bet_id');
    }
}

