<?php

namespace App\Http\Controllers;

use App\Http\Requests\BothOddsProfitRequest;
use Inertia\Inertia;

class BothOddsProfitController extends Controller
{
    public function index()
    {
        return Inertia::render('BothOddsProfit/BothOddsProfit', [
            'subscription_expiry' => now()->addDays(5)->toDateString(), // 5 days from now
        ]);
    }

    public function calculate(BothOddsProfitRequest $request)
    {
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
                'subscription_expiry' => now()->addDays(5)->toDateString(), // 5 days from now
            ]);
        }

        // Step 3: Dual profit impossible
        return Inertia::render('BothOddsProfit/BothOddsProfit', [
            'results' => [
                'overlap' => false,
                'message' => '❌ Oops! Overlap. No guaranteed profit possible with this odds combo.',
                'reason' => 'no_overlap',
            ],
            'subscription_expiry' => now()->addDays(5)->toDateString(), // 5 days from now
        ]);

    }
}
