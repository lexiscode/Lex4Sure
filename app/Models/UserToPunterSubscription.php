<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class UserToPunterSubscription extends Model
{
    use HasFactory;
    use HasTableName;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::USER_MODULE->value.'__subscriptions';

    /** {@inheritdoc} */
    protected $fillable= [
        'user_id', 'punter_id', 'plan', 'amount', 'is_active'
    ];

    /** {@inheritdoc} */
    protected $casts = [
        'is_active' => 'boolean',
    ];

    /** {@inheritdoc} */
    protected $relations = [
        'user',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function punter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'punter_id');
    }

}
