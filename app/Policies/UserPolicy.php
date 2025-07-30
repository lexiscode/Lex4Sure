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
    
    public function accessBetModes(User $user): bool
    {
        return $user->role === 'punter';
    }

    public function managePlatform(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function subscribeToPunter(User $user): bool
    {
        return $user->role === 'user';
    }
}
