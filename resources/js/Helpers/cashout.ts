export interface CashoutInputData {
  initial_stake: string;
  initial_odds: string;
  current_odds: string;
  cashout_offer: string;
  match_progress: number;
  confidence_level: number;
  your_team_score: string;
  opponent_score: string;
}

export interface CashoutResult {
  recommendation: string;
  explanation: string;
  projected_return: number;
  cashout_offer: number;
  cashout_percentage: string;
  risk_score: string;
  error?: string;
}

export function calculateCashoutDecision(data: CashoutInputData): CashoutResult | null {
  const {
    initial_stake,
    initial_odds,
    current_odds,
    cashout_offer,
    match_progress,
    confidence_level,
    your_team_score,
    opponent_score,
  } = data;

  const isValid =
    initial_stake &&
    initial_odds &&
    current_odds &&
    cashout_offer &&
    your_team_score !== '' &&
    opponent_score !== '' &&
    !isNaN(Number(initial_stake)) &&
    !isNaN(Number(initial_odds)) &&
    !isNaN(Number(current_odds)) &&
    !isNaN(Number(cashout_offer));

  if (!isValid) return null;

  if (Number(cashout_offer) < Number(initial_stake)) {
    return {
      recommendation: '',
      explanation: '',
      projected_return: 0,
      cashout_offer: 0,
      cashout_percentage: '0',
      risk_score: '0',
      error: 'Cashout offer must be greater than your initial stake.',
    };
  }

  const projectedReturn = Number(initial_stake) * Number(initial_odds);
  const cashoutPercentage = (Number(cashout_offer) / projectedReturn) * 100;
  const oddsDropRatio = Number(current_odds) / Number(initial_odds);
  const matchProgressFactor = match_progress / 100;
  const confidence = confidence_level / 100;

  const teamScore = parseInt(your_team_score);
  const oppScore = parseInt(opponent_score);
  const goalDiff = teamScore - oppScore;

  let scoreFactor = 0;
  if (goalDiff >= 2) scoreFactor = 0.2;
  else if (goalDiff <= -1) scoreFactor = -0.2;

  const rawRisk = (1 - oddsDropRatio) * 0.4 + (1 - matchProgressFactor) * 0.3 + confidence * 0.3 + scoreFactor;
  const riskScore = Math.min(Math.max(rawRisk, 0), 1);

  let recommendation = 'NEUTRAL';
  let explanation = 'Either option could work depending on your risk appetite.';

  if (cashoutPercentage < 70 && riskScore >= 0.5) {
    recommendation = 'HOLD';
    explanation = 'Holding your bet may yield a better return if things go as expected.';
  } else if (cashoutPercentage > 85 && riskScore < 0.4) {
    recommendation = 'CASHOUT';
    explanation = 'Taking the current offer is safer given odds drop and progress.';
  }

  return {
    recommendation,
    explanation,
    projected_return: projectedReturn,
    cashout_offer: Number(cashout_offer),
    cashout_percentage: cashoutPercentage.toFixed(2),
    risk_score: riskScore.toFixed(2),
  };
}
