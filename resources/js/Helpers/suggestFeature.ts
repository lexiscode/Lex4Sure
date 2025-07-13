import { RiskInputData } from '@/types';

export type SuggestedFeature =
  | 'Both-Odds-Profit'
  | 'Dutch-Mode'
  | 'Safe-Mode'
  | 'Stop-Loss-Mode'
  | null;

export function suggestFeature(input: RiskInputData): SuggestedFeature {
  const { lowOdd, highOdd, confidence, stopLoss, capital } = input;
  const oddsRatio = highOdd / lowOdd;

  // Suggest SafeMode
  if (confidence >= 80 && stopLoss <= 25 && capital <= 50000) {
    return 'Safe-Mode';
  }
  
  // Suggest BothOddsProfit
  if (oddsRatio > 1.3 && confidence >= 60 && stopLoss <= 30) {
    return 'Both-Odds-Profit';
  }

  // Suggest StopLossMode
  if (stopLoss > 30 && confidence >= 60) {
    return 'Stop-Loss-Mode';
  }

  // DutchMode fallback (future support for multi-odds)
  if (capital >= 50000 && confidence <= 60) {
    return 'Dutch-Mode';
  }

  return null;
}
