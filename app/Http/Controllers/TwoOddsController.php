<?php

namespace App\Http\Controllers;

use App\Http\Requests\TwoOddsBetRequest;
use Inertia\Inertia;

class TwoOddsController extends Controller
{
    public function index()
    {
        return Inertia::render('TwoOdds/TwoOdds', [
            'subscription_expiry' => now()->addDays(5)->toDateString(), // 5 days from now
        ]);
    }

    public function calculate(TwoOddsBetRequest $request)
    {
        $betData = $request->validated();

        $capital = $betData['capital'];
        $lowOdd = $betData['low_odd'];
        $highOdd = $betData['high_odd'];

        // Step 1: Calculate the exact stake to guarantee capital recovery if high odd wins
        $stakeHigh = $capital / $highOdd;
        $stakeLow = $capital - $stakeHigh;

        // Step 2: Calculate return on the low odd
        $returnLow = $stakeLow * $lowOdd;
        $profitLow = $returnLow - $capital;

        // Step 3: Decide whether profit is possible
        if ($returnLow > $capital) {
            return Inertia::render('TwoOdds/TwoOdds', [
                'results' => [
                    'capital' => $capital,
                    'low_odd' => $lowOdd,
                    'high_odd' => $highOdd,
                    'stake_low' => round($stakeLow, 2),
                    'stake_high' => round($stakeHigh, 2),
                    'return_low_win' => round($returnLow, 2),
                    'return_high_win' => round($capital, 2),
                    'profit_low_win' => round($profitLow, 2),
                    'profit_high_win' => 0,
                    'guaranteed' => true,
                ],
                'subscription_expiry' => now()->addDays(5)->toDateString(), // 5 days from now
            ]);
        }

        // No profit scenario
        return Inertia::render('TwoOdds/TwoOdds',[
            'results' => ['guaranteed' => false],
            'subscription_expiry' => now()->addDays(5)->toDateString(), // 5 days from now
        ]);

    }
}
