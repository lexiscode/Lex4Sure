<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Traits\HandlesSubscriptionStatus;

class CashoutDecisionController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());
        return Inertia::render('CashoutHelper/CashoutDecision', [
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

}
