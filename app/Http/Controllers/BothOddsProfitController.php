<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Actions\BetService;
use App\Traits\HandlesSubscriptionStatus;
use App\Http\Requests\BothOddsProfitRequest;

final class BothOddsProfitController extends Controller
{
    use HandlesSubscriptionStatus;

    public function __construct(
        private readonly BetService $betService
    ) {}

    public function index()
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());
        return Inertia::render('BothOddsProfit/BothOddsProfit', array_merge([
            'subscription_expiry' => $subscriptionData['expiry'],
        ], $this->betService->optionsForForm()));
    }

    public function calculate(BothOddsProfitRequest $request)
    {
        $subscriptionData = $this->getSubscriptionStatusAndExpiry(auth()->user());

        $betData = $request->validated();

        $capital = $betData['capital'];
        $lowOdd = $betData['low_odd'];
        $highOdd = $betData['high_odd'];

        $oddsRatio = $highOdd / $lowOdd;
        // Step 1: Extreme gap detection
        if ($oddsRatio > 100) { // currently set to gap of 20 permitted
            return Inertia::render('BothOddsProfit/BothOddsProfit', [
                'results' => [
                    'guaranteed' => false,
                    'reason' => 'extreme_gap',
                    'odds_ratio' => round($oddsRatio, 2),
                ],
            ]);
        }

        // Step 2: Dual profit logic. Try placing higher stake on lower odd
        $minX = $capital / $lowOdd;
        $maxX = $capital - ($capital / $highOdd);

        if ($minX < $maxX) {
            // There is a valid range for x that guarantees profit
            $stakeLow = ($minX + $maxX) / 2; // midpoint for safety
            $stakeHigh = $capital - $stakeLow;

            $returnLow = $stakeLow * $lowOdd;
            $returnHigh = $stakeHigh * $highOdd;

            $profitLow = $returnLow - $capital;
            $profitHigh = $returnHigh - $capital;

            return Inertia::render('BothOddsProfit/BothOddsProfit', [
                'results' => [
                    'capital' => $capital,
                    'low_odd' => $lowOdd,
                    'high_odd' => $highOdd,
                    'stake_low' => round($stakeLow, 2),
                    'stake_high' => round($stakeHigh, 2),
                    'return_low_win' => round($returnLow, 2),
                    'return_high_win' => round($returnHigh, 2),
                    'profit_low_win' => round($profitLow, 2),
                    'profit_high_win' => round($profitHigh, 2),
                    'guaranteed' => true,
                ],
                'subscription_expiry' => $subscriptionData['expiry'],
            ]);
        }

        // Step 3: Dual profit impossible
        return Inertia::render('BothOddsProfit/BothOddsProfit', [
            'results' => [
                'overlap' => false,
                'message' => '❌ Oops! Overlap. No guaranteed profit possible with this odds combo.',
                'reason' => 'no_overlap',
            ],
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);

    }
}
