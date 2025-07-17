<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Traits\HandlesSubscriptionStatus;

class RiskRewardSimulatorController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());
        return Inertia::render('RiskRewardSimulator/RiskRewardSimulator', [
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }
}
