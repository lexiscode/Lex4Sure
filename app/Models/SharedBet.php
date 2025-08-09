<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class SharedBet extends Model
{
    use HasFactory;
    use HasTableName;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::PUNTER_MODULE->value.'__shared_bets';

    protected $fillable = [
        'uuid',
        'punter_id',
        'bet_mode',
        'settings_json',
        'expires_at',
    ];

    protected $casts = [
        'settings_json' => 'array',
        'expires_at' => 'datetime',
    ];

    protected $relations = [
        'punter',
    ];

    public function punter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'punter_id');
    }

}
