<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class RiskRewardSimulatorController extends Controller
{
    public function index()
    {
        return Inertia::render('RiskRewardSimulator/RiskRewardSimulator', [
            'subscription_expiry' => now()->addDays(5)->toDateString(),
        ]);
    }
}
