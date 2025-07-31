<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class Subscription extends Model
{
    use HasFactory;
    use HasTableName;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::PUNTER_MODULE->value.'__subscriptions';

    /** {@inheritdoc} */
    protected $fillable= [
        'user_id', 'plan', 'amount', 'is_active'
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
        return $this->belongsTo(User::class);
    }

}
