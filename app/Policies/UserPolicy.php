<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    /**
     * Create a new policy instance.
     */
    public function __construct()
    {
        //
    }

    public function punter(User $user): bool
    {
        return $user->role === 'punter';
    }

    public function admin(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function subscribers(User $user): bool
    {
        return $user->role === 'user';
    }
}
