<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Http\Requests\DutchModeRequest;
use App\Traits\HandlesSubscriptionStatus;

class FlexibleDutchModeController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());
        return Inertia::render('DutchMode/FlexibleDutchMode', [
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

    public function calculate(DutchModeRequest $request)
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());

        $data = $request->validated();
        $capital = $data['capital'];
        $odds = $data['odds']; // e.g., [2.8, 3.3, 3.6]

        if (count($odds) < 2) {
            return Inertia::render('DutchMode/FlexibleDutchMode', [
                'results' => [
                    'guaranteed' => false,
                    'reason' => '❌ Not enough odds. Enter at least 2 outcomes.',
                ],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        foreach ($odds as $odd) {
            if ($odd <= 1) {
                return Inertia::render('DutchMode/FlexibleDutchMode', [
                    'results' => [
                        'guaranteed' => false,
                        'reason' => '❌ Invalid odd. Odds must be greater than 1.',
                    ],
                    'subscription_expiry' => $subscriptionData['expiry'],
                ]);
            }
        }

        // ✅ Step 1: For each odd, calculate the minimum stake to get back at least the capital
        $stakes = [];
        $totalStaked = 0;
        $breakdowns = [];

        foreach ($odds as $odd) {
            $stake = $capital / $odd;
            $stakes[] = $stake;
            $totalStaked += $stake;
        }

        // ✅ Step 2: Rebuild breakdowns
        foreach ($odds as $i => $odd) {
            $stake = $stakes[$i];
            $payout = $stake * $odd;
            $profit = $payout - $capital;

            $breakdowns[] = [
                'odd' => round($odd, 2),
                'stake' => round($stake, 2),
                'payout' => round($payout, 2),
                'profit' => round($profit, 2),
            ];
        }

        $minReturn = min(array_map(fn($b) => $b['payout'], $breakdowns));
        $isSafe = $minReturn >= $capital;
        $remaining = $capital - $totalStaked;

        if ($remaining < 0) {
            // Calculate suggestion metadata for frontend
            $inverseSum = array_sum(array_map(fn($odd) => 1 / $odd, $odds));

            return Inertia::render('DutchMode/FlexibleDutchMode', [
                'results' => [
                    'guaranteed' => false,
                    'reason' => '❌ Not a suitable odd combination. No capital guaranteed.',
                    'suggestions' => [
                        'can_suggest' => true,
                        'original_odds' => $odds,
                        'capital' => $capital,
                        'total_staked' => round($totalStaked, 2),
                        'inverse_sum' => round($inverseSum, 4),
                    ],
                ],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        return Inertia::render('DutchMode/FlexibleDutchMode', [
            'results' => [
                'capital' => $capital,
                'stakes' => $breakdowns,
                'total_staked' => round($totalStaked, 2),
                'unallocated' => round($remaining, 2),
                'guaranteed' => $isSafe,
                'reason' => $isSafe
                    ? '🎉 Yaay!!! Perfect! Capital retained for each outcome!'
                    : '⚠️ At least one outcome won’t return your full capital.',
            ],
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

}
