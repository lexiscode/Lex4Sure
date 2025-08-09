<?php

namespace App\Actions;

final readonly class SafeModeService
{
    /**
     * Calculate results for dual-profit mode
     *
     * @param array $punterSettings - punter's locked settings (odds etc)
     * @param array $subscriberInput - subscriber-supplied odds/capital
     * @return array - structured result (stakes, profits, etc)
     */
    public function calculate(array $punterSettings, array $subscriberInput)
    {
        $lowOdd = $subscriberInput['low_odd'] ?? $punterSettings['low_odd'] ?? null;
        $highOdd = $subscriberInput['high_odd'] ?? $punterSettings['high_odd'] ?? null;
        $capital = $subscriberInput['capital'] ?? $punterSettings['capital'] ?? 0;
        $expected = $subscriberInput['expected_to_win'] ?? $punterSettings['expected_to_win'] ?? null;
        $stopLoss = $subscriberInput['max_stop_loss'] ?? $punterSettings['max_stop_loss'] ?? null;

        // Flip based on expectation
        $expectedOdd = $expected === 'low' ? $lowOdd : $highOdd;
        $unexpectedOdd = $expected === 'low' ? $highOdd : $lowOdd;

        // Calculate max stake on unexpected outcome (to keep loss within stop-loss)
        $stakeUnexpected = $stopLoss / ($unexpectedOdd - 1);
        $stakeExpected = $capital - $stakeUnexpected;

        // Returns
        $returnExpected = $stakeExpected * $expectedOdd;
        $profitExpected = $returnExpected - $capital;

        $returnUnexpected = $stakeUnexpected * $unexpectedOdd;
        $netLossUnexpected = $capital - $returnUnexpected;

        $grossForExpected = $profitExpected + $capital;
        $grossForUnexpected = $capital - $netLossUnexpected;

        return [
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
        ];
    }
}
