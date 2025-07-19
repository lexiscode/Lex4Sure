<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Http\Requests\DutchModeRequest;
use App\Traits\HandlesSubscriptionStatus;

class DutchModeController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());
        return Inertia::render('DutchMode/DutchMode', [
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

    public function calculate(DutchModeRequest $request)
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());

        $data = $request->validated();

        $capital = $data['capital'];
        $odds = $data['odds']; // array of odds [1.48, 3.33, 4.20, ...]

        if (count($odds) < 2) {
            return Inertia::render('DutchMode/DutchMode', [
                'results' => [
                    'guaranteed' => false,
                    'reason' => '❌ Not enough odds. Enter at least 2 outcomes to calculate dutching.',
                ],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        // Step 1: Sum of reciprocals (∑ 1/odds)
        $inverseSum = 0;
        foreach ($odds as $odd) {
            if ($odd <= 1) {
                return Inertia::render('DutchMode/DutchMode', [
                    'results' => [
                        'guaranteed' => false,
                        'message' => '❌ Invalid odd. Odds must be greater than 1.',
                    ],
                    'subscription_expiry' => $subscriptionData['expiry'],
                ]);
            }
            $inverseSum += 1 / $odd;
        }

        // Step 2: Check if dutching is possible (inverse sum should be <= 1)
        if ($inverseSum >= 1) {
            return Inertia::render('DutchMode/DutchMode', [
                'results' => [
                    'guaranteed' => false,
                    'reason' => '❌ Unprofitable odds. Odds imply no guaranteed return.',
                    'inverse_sum' => round($inverseSum, 4),
                ],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        // Step 3: Calculate base unit & individual stakes/payouts
        $baseUnit = $capital / $inverseSum;
        $stakes = [];
        $payouts = [];

        foreach ($odds as $odd) {
            $stake = $baseUnit * (1 / $odd);
            $stakes[] = [
                'odd' => $odd,
                'stake' => round($stake, 2),
            ];
            $payouts[] = $stake * $odd;
        }

        // Step 4: Check for payout variance (max-min <= ₦2)
        $maxPayout = max($payouts);
        $minPayout = min($payouts);
        $variance = $maxPayout - $minPayout;

        if ($variance > 2) {
            return Inertia::render('DutchMode/DutchMode', [
                'results' => [
                    'guaranteed' => false,
                    'reason' => '❌ Payout variance too high. Dutching not stable for equal profit.',
                    'min_payout' => round($minPayout, 2),
                    'max_payout' => round($maxPayout, 2),
                    'variance' => round($variance, 2),
                ],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        // Step 5: Return equal profit result
        $averagePayout = array_sum($payouts) / count($payouts);
        $profit = $averagePayout - $capital;

        return Inertia::render('DutchMode/DutchMode', [
            'results' => [
                'capital' => $capital,
                'stakes' => $stakes,
                'payout' => round($averagePayout, 2),
                'profit' => round($profit, 2),
                'roi' => round(($profit / $capital) * 100, 2) . '%',
                'guaranteed' => true,
                'reason' => '🎉 Yaay!!! Perfect! Equal profit is guaranteed regardless of which outcome wins.'
            ],
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }
}
