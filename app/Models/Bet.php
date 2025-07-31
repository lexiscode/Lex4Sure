<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

final class Bet extends Model
{
    use HasFactory;
    use HasTableName;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::PUNTER_MODULE->value.'__punter_bets';

    protected $fillable = [
        'punter_id', 'title', 'stake', 'odd', 'result'
    ];

    protected $relations = [
        'punter',
    ];

    public function punter()
    {
        return $this->belongsTo(User::class, 'punter_id');
    }
}
