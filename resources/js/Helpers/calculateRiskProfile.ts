import { RiskInputData, RiskCalculationResult } from '@/types';

export const calculateRiskProfile = (input: RiskInputData): RiskCalculationResult => {
  const { capital, lowOdd, highOdd, confidence, stopLoss } = input;

  const avgOdd = (lowOdd + highOdd) / 2;
  const expectedReturn = capital * avgOdd * (confidence / 100);
  const maxLoss = (capital * stopLoss) / 100;

  let riskLevel: RiskCalculationResult['riskLevel'] = 'Moderate';
  if (stopLoss <= 20) riskLevel = 'Safe';
  else if (stopLoss > 50) riskLevel = 'High';

  return {
    expectedReturn: Math.round(expectedReturn),
    maxLoss: Math.round(maxLoss),
    riskLevel,
    dataForChart: [
      { label: 'Expected Gain', value: Math.round(expectedReturn) },
      { label: 'Max Loss', value: Math.round(maxLoss) },
      { label: 'Remaining Capital', value: capital - maxLoss },
    ],
  };
};
