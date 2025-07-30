<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

final class PunterProfile extends Model
{
    use HasFactory;
    use HasTableName;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::USER_MODULE->value.'__punter_profiles';

    /** {@inheritdoc} */
    protected $fillable= [
        'user_id', 'bio', 'avatar_url'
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
