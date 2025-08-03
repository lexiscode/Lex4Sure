<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Factories\HasFactory;

final class Bet extends Model
{
    use HasFactory;
    use HasTableName;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::PUNTER_MODULE->value.'__punter_bets';

    protected $fillable = [
        'punter_id', 'home_team', 'away_team', 'league_title', 'date_time', 'gross_profit', 'profit', 'result'
    ];

    protected $relations = [
        'punter', 'betStakes'
    ];

    public function punter()
    {
        return $this->belongsTo(User::class, 'punter_id');
    }

    public function betStakes(): HasMany
    {
        return $this->hasMany(BetStake::class, 'bet_id');
    }

}
