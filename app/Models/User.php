<?php

namespace App\Models;

use App\Enums\AppPrefixEnum;
use App\Traits\HasTableName;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Contracts\Auth\CanResetPassword;
use App\Notifications\ResetPasswordNotification;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Auth\MustVerifyEmail as MustVerifyEmailTrait;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * @property int $id
 * @property string $username
 * @property string $first_name
 * @property string $last_name
 * @property string $role
 * @property string $email
 * @property string $password
 * @property string|null $account_holder
 * @property string|null $account_number
 * @property string|null $bank_name
 * @property string|null $referral_code
 * @property string|null $referred_by
 * @property Carbon|null $email_verified_at
 * @property string|null $remember_token
 * @property Carbon $created_at
 * @property Carbon|null $updated_at
 */
class User extends Authenticatable implements CanResetPassword, MustVerifyEmail
{
    use HasApiTokens;
    use HasFactory;
    use Notifiable;
    use HasTableName;
    use MustVerifyEmailTrait;

    /** @inheritdoc  */
    protected $table = AppPrefixEnum::USER_MODULE->value.'__users';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'username', 'first_name','last_name',
        'email', 'password', 'role', 'account_holder',
        'account_number', 'bank_name', 'referral_code', 'referred_by'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    protected $relations = [
        'referrals', 'payment', 'subscriptions', 'punterProfile', 'userToPunterSubscriptions'
    ];

    protected static function booted()
    {
        static::creating(function ($user) {
            $user->referral_code = $user->username;
        });
    }

    public function referrals(): HasMany
    {
        return $this->hasMany(User::class, 'referred_by');
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    public function punterProfile()
    {
        return $this->hasOne(PunterProfile::class);
    }

    public function sendPasswordResetNotification($token)
    {
        $this->notify(new ResetPasswordNotification($token));
    }

    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    public function isPunter()
    {
        return $this->role === 'punter';
    }

    public function isRegularUser()
    {
        return $this->role === 'user';
    }

    // Punters this user is subscribed to
    public function subscribedPunters(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'punters__subscriptions_pivot', 'subscriber_id', 'punter_id')->withTimestamps();
    }

    // Subscribers to this user (if punter)
    public function punterSubscribers(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'punters__subscriptions_pivot', 'punter_id', 'subscriber_id')->withTimestamps();
    }

    // As subscriber, can subscribe to multiple punters
    public function userToPunterSubscriptions(): HasMany
    {
        return $this->hasMany(UserToPunterSubscription::class);
    }

    // As punter, can have many subscribers
    public function subscribers(): HasMany
    {
        return $this->hasMany(UserToPunterSubscription::class, 'punter_id');
    }

}
