<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class CashoutDecisionController extends Controller
{
    public function index()
    {
        return Inertia::render('CashoutHelper/CashoutDecision', [
            'subscription_expiry' => now()->addDays(5)->toDateString(), // 5 days from now
        ]);
    }

}
