<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use App\Http\Requests\SafeModeRequest;
use App\Traits\HandlesSubscriptionStatus;

class SafeModeController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {

        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());
        return Inertia::render('SafeMode/SafeMode', [
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

    public function calculate(SafeModeRequest $request)
    {

        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());

        $data = $request->validated();

        $capital = $data['capital'];
        $lowOdd = $data['low_odd'];
        $highOdd = $data['high_odd'];
        $expected = $data['expected_to_win'];
        $stopLoss = $data['max_stop_loss'];

        // Flip based on expectation
        $expectedOdd = $expected === 'low' ? $lowOdd : $highOdd;
        $unexpectedOdd = $expected === 'low' ? $highOdd : $lowOdd;

        // Calculate max stake on unexpected outcome (to keep loss within stop-loss)
        $stakeUnexpected = $stopLoss / ($unexpectedOdd - 1);
        $stakeExpected = $capital - $stakeUnexpected;

        if ($stakeUnexpected < 0 || $stakeExpected < 0) {
            return Inertia::render('SafeMode/SafeMode', [
                'results' => ['valid' => false, 'reason' => '❌ Invalid stop-loss or capital'],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        if (($highOdd - $lowOdd) < 35) {
            return Inertia::render('SafeMode/SafeMode', [
                'results' => ['valid' => false, 'reason' => '❌ The odds gap is tight and therefore, unprofitable. Increase the odds gap further to about 35 and above'],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        // Returns
        $returnExpected = $stakeExpected * $expectedOdd;
        $profitExpected = $returnExpected - $capital;

        $returnUnexpected = $stakeUnexpected * $unexpectedOdd;
        $netLossUnexpected = $capital - $returnUnexpected;

        $grossForExpected = $profitExpected + $capital;
        $grossForUnexpected = $capital - $netLossUnexpected;

        return Inertia::render('SafeMode/SafeMode', [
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
                'loss_if_unexpected_wins' => round($netLossUnexpected, 2),
                'gross_if_expected_wins' => round($grossForExpected, 2),
                'gross_if_unexpected_wins' => round($grossForUnexpected, 2),
                'valid' => true,
                'reason' => '🎉 Yaayy!!! This combination yields something interesting! Check it out!'
            ],
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }
}
