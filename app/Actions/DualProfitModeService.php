<?php

namespace App\Actions;

final readonly class DualProfitModeService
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
        $capital = $subscriberInput['capital'] ?? $punterSettings['punter_capital'] ?? 0;

        $minX = $capital / $lowOdd;
        $maxX = $capital - ($capital / $highOdd);

        if ($minX < $maxX) {
            $stakeLow = ($minX + $maxX) / 2;
            $stakeHigh = $capital - $stakeLow;

            $returnLow = $stakeLow * $lowOdd;
            $returnHigh = $stakeHigh * $highOdd;

            $profitLow = $returnLow - $capital;
            $profitHigh = $returnHigh - $capital;

            return  [
                'capital' => $capital,
                'low_odd' => $lowOdd,
                'high_odd' => $highOdd,
                'stake_low' => round($stakeLow, 2),
                'stake_high' => round($stakeHigh, 2),
                'return_low_win' => round($returnLow, 2),
                'return_high_win' => round($returnHigh, 2),
                'profit_low_win' => round($profitLow, 2),
                'profit_high_win' => round($profitHigh, 2),
            ];
        }
    }
}
