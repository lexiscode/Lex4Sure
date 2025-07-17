<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Traits\HandlesSubscriptionStatus;
use App\Http\Requests\StopLossOddsRequest;

class StopLossModeController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());
        return Inertia::render('StopLossMode/StopLossMode', [
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

    public function calculate(StopLossOddsRequest $request)
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());

        $data = $request->validated();

        $capital = $data['capital'];
        $lowOdd = $data['low_odd'];
        $highOdd = $data['high_odd'];
        $expected = $data['expected_to_win'];
        $stopLoss = $data['max_stop_loss'];

        // Define odds based on expectation
        $expectedOdd = $expected === 'low' ? $lowOdd : $highOdd;
        $unexpectedOdd = $expected === 'low' ? $highOdd : $lowOdd;

        // Step 1: Stake on unexpected bet to limit loss to stop-loss
        $stakeUnexpected = ($capital - $stopLoss) / $unexpectedOdd;
        $stakeExpected = $capital - $stakeUnexpected;

        // Step 2: Calculate profit on expected
        $returnExpected = $stakeExpected * $expectedOdd;
        $profitExpected = $returnExpected - $capital;

        // Step 3: Validate
        if ($stakeUnexpected < 0 || $stakeExpected < 0) {
            return Inertia::render('StopLossMode/StopLossMode', [
                'results' => ['valid' => false, 'reason' => '❌ Invalid stop-loss or capital'],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        if ($profitExpected <= 0) {
            return Inertia::render('StopLossMode/StopLossMode', [
                'results' => ['valid' => false, 'reason' => "❌ Could not calculate a valid stake split for this setup. Stop-loss value won't guarantee profit on expected outcome. Try another value!"],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        if ($profitExpected < $stopLoss) {
            return Inertia::render('StopLossMode/StopLossMode', [
                'results' => ['valid' => false, 'reason' => '❌ Not a favorable odds combination. Try a different odds combination entirely or change your odd-to-win expectation!'],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        // Step 4: Compute min and max acceptable stop-loss (for frontend use)
        $minStopLoss = round($capital - ($capital * $expectedOdd) / ($unexpectedOdd + $expectedOdd), 2);
        $maxStopLoss = round(($unexpectedOdd - 1) * $capital / $unexpectedOdd, 2);

        $grossForExpected = $profitExpected + $capital;
        $grossForUnexpected = $capital - $stopLoss;

        return Inertia::render('StopLossMode/StopLossMode', [
            'results' => [
                'capital' => $capital,
                'low_odd' => $lowOdd,
                'high_odd' => $highOdd,
                'max_stop_loss' => $stopLoss,
                'expected_to_win' => $expected,
                'expected_odd' => $expectedOdd,
                'unexpected_odd' => $unexpectedOdd,
                'stake_expected' => round($stakeExpected, 2),
                'stake_unexpected' => round($stakeUnexpected, 2),
                'profit_if_expected_wins' => round($profitExpected, 2),
                'loss_if_unexpected_wins' => $stopLoss,
                'stop_loss_min' => $minStopLoss,
                'stop_loss_max' => $maxStopLoss,
                'gross_if_expected_wins' => round($grossForExpected, 2),
                'gross_if_unexpected_wins' => round($grossForUnexpected, 2),
                'valid' => true,
                'reason' => '🎉 Yaayy!!! This combination yields something interesting! Check it out!'
            ],
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

}
