<?php

namespace App\Traits;

trait UserToPunterSubscriptionStatus
{
    public function getSubscriptionStatusAndExpiry($user)
    {
        // Get the latest subscription and check if it's active
        $latestSubscription = $user->userToPunterSubscriptions()->latest()->first();
        $isActive = $latestSubscription?->is_active == 1;

        // Determine subscription expiry
        $subscriptionExpiry = null;
        if ($isActive && $latestSubscription) {
            $createdAt = $latestSubscription->created_at;
            $expiryDate = match ($latestSubscription->plan) {
                'daily' => $createdAt->copy()->addDay(),
                'weekly' => $createdAt->copy()->addDays(7),
                'monthly' => $createdAt->copy()->addMonth(),
                default => null,
            };
            $subscriptionExpiry = optional($expiryDate)->toDateString();
        }

        return [
            'status' => $isActive,
            'expiry' => $subscriptionExpiry,
        ];
    }
}
