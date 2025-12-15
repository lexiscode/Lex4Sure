// Flexible Dutch Mode Odds Suggestion Engine

export interface OddSuggestion {
  strategy: 'scale_all' | 'adjust_individual' | 'stop_loss_integration';
  viable: boolean;
  suggestedOdds: number[];
  originalOdds: number[];
  explanation: string;
  analysis: {
    originalInverseSum: number;
    adjustedInverseSum: number;
    scalingFactor?: number;
    specificChanges?: Array<{
      index: number;
      original: number;
      suggested: number;
      reason: string;
    }>;
  };
  capitalImpact?: {
    originalRequirement: number;
    adjustedRequirement: number;
    savings: number;
  };
  stopLossScenario?: {
    recommended: boolean;
    maxLoss: number;
    minCapitalNeeded: number;
  };
}

/**
 * Strategy 1: Proportional Scaling
 * Scales all odds proportionally to fit capital constraint
 */
export function suggestScaledOdds(odds: number[], capital: number): OddSuggestion {
  // Step 1: Calculate inverse sum
  const inverseSum = odds.reduce((sum, odd) => sum + (1 / odd), 0);

  // Step 2: Calculate scaling factor with safety margin
  // When inverseSum > 1, we need to INCREASE odds
  // New inverseSum = inverseSum / scalingFactor, so scalingFactor = inverseSum / targetInverseSum
  // Use 0.93 instead of 0.95 to account for rounding errors
  const targetInverseSum = 0.93;
  const scalingFactor = inverseSum / targetInverseSum;

  // Step 3: Scale all odds
  const suggestedOdds = odds.map(odd =>
    Math.round(odd * scalingFactor * 100) / 100
  );

  // Step 4: Verify solution
  const newInverseSum = suggestedOdds.reduce((sum, odd) => sum + (1 / odd), 0);

  // Step 5: Calculate capital impact
  const originalRequirement = odds.reduce((sum, odd) => sum + (capital / odd), 0);
  const adjustedRequirement = suggestedOdds.reduce((sum, odd) => sum + (capital / odd), 0);

  // Calculate average percentage increase
  const avgIncrease = ((scalingFactor - 1) * 100).toFixed(1);

  return {
    strategy: 'scale_all',
    viable: newInverseSum <= 0.98, // Allow some margin for rounding errors
    suggestedOdds,
    originalOdds: odds,
    explanation: `All odds scaled by ${scalingFactor.toFixed(2)}× (avg +${avgIncrease}%) to fit your ₦${capital.toLocaleString()} capital`,
    analysis: {
      originalInverseSum: inverseSum,
      adjustedInverseSum: newInverseSum,
      scalingFactor,
    },
    capitalImpact: {
      originalRequirement: Math.round(originalRequirement),
      adjustedRequirement: Math.round(adjustedRequirement),
      savings: Math.round(originalRequirement - adjustedRequirement),
    },
  };
}

/**
 * Strategy 2: Individual Adjustments
 * Identifies and adjusts specific high-impact odds
 */
export function suggestIndividualAdjustments(odds: number[], capital: number): OddSuggestion {
  const inverseSum = odds.reduce((sum, odd) => sum + (1 / odd), 0);
  const excessRatio = inverseSum - 1; // How much over budget we are

  // Find highest impact odds (lowest odds = highest stake requirement)
  const oddsWithIndex = odds.map((odd, index) => ({
    odd,
    index,
    weight: 1/odd,
    stake: capital / odd
  }));
  oddsWithIndex.sort((a, b) => b.weight - a.weight);

  // Strategy: Increase the 1-2 lowest odds to reduce their stake requirement
  const changesNeeded = [];
  const suggestedOdds = [...odds];

  // Target inverse sum (same as Strategy 1)
  const targetInverseSum = 0.93;
  const totalReductionNeeded = inverseSum - targetInverseSum;

  const numToAdjust = Math.min(2, oddsWithIndex.length);

  // Distribute the reduction across the highest-impact odds
  let remainingReduction = totalReductionNeeded;

  for (let i = 0; i < numToAdjust && remainingReduction > 0.001; i++) {
    const { odd, index, weight, stake } = oddsWithIndex[i];

    // First odd takes more of the reduction, second odd takes the rest
    const reductionShare = i === 0 ?
      Math.min(weight * 0.5, remainingReduction * 0.7) : // First odd: up to 70% of remaining
      Math.min(weight * 0.3, remainingReduction);         // Second odd: all remaining (up to 30% of its weight)

    const newWeight = weight - reductionShare;
    const newOdd = 1 / newWeight;

    suggestedOdds[index] = Math.round(newOdd * 100) / 100;

    // Recalculate actual reduction after rounding
    const actualNewWeight = 1 / suggestedOdds[index];
    const actualReduction = weight - actualNewWeight;

    changesNeeded.push({
      index,
      original: odd,
      suggested: suggestedOdds[index],
      reason: `High stake requirement (₦${Math.round(stake).toLocaleString()})`,
    });

    remainingReduction -= actualReduction;
  }

  const newInverseSum = suggestedOdds.reduce((sum, odd) => sum + (1 / odd), 0);

  return {
    strategy: 'adjust_individual',
    viable: newInverseSum <= 0.98, // Allow some margin for rounding errors
    suggestedOdds,
    originalOdds: odds,
    explanation: `Adjusted ${changesNeeded.length} specific odd(s) with highest stake requirements`,
    analysis: {
      originalInverseSum: inverseSum,
      adjustedInverseSum: newInverseSum,
      specificChanges: changesNeeded,
    },
  };
}

/**
 * Strategy 3: Stop-Loss Integration
 * Keeps original odds but accepts partial capital protection
 */
export function suggestWithStopLoss(odds: number[], capital: number, stopLossPercent: number = 20): OddSuggestion {
  const inverseSum = odds.reduce((sum, odd) => sum + (1 / odd), 0);

  // Calculate acceptable loss
  const maxLoss = capital * (stopLossPercent / 100);

  // Calculate minimum capital needed for full protection
  const fullProtectionNeeded = odds.reduce((sum, odd) => sum + (capital / odd), 0);
  const deficit = fullProtectionNeeded - capital;

  const isViable = deficit <= maxLoss;

  // Calculate actual stakes by scaling down proportionally
  const availableCapital = capital - maxLoss;
  const scaleFactor = availableCapital / fullProtectionNeeded;

  const stakes = odds.map(odd => {
    const idealStake = capital / odd;
    return Math.round(idealStake * scaleFactor * 100) / 100;
  });

  const totalStaked = stakes.reduce((sum, stake) => sum + stake, 0);

  // Calculate outcomes for each odd winning
  const outcomes = odds.map((odd, idx) => {
    const payout = stakes[idx] * odd;
    const profit = payout - capital;
    const loss = capital - payout;
    return {
      odd,
      stake: stakes[idx],
      payout: Math.round(payout * 100) / 100,
      profit: Math.round(profit * 100) / 100,
      loss: Math.round(loss * 100) / 100,
      isProfit: profit > 0,
    };
  });

  const worstCaseLoss = Math.max(...outcomes.map(o => o.loss));

  return {
    strategy: 'stop_loss_integration',
    viable: isViable,
    suggestedOdds: odds, // Keep original odds
    originalOdds: odds,
    explanation: isViable
      ? `Stake ₦${Math.round(totalStaked).toLocaleString()} total across all odds. Worst-case loss: ₦${Math.round(worstCaseLoss).toLocaleString()} (${stopLossPercent}% stop-loss).`
      : `Stop-loss strategy not viable. Required capital (₦${Math.round(fullProtectionNeeded).toLocaleString()}) exceeds acceptable loss threshold.`,
    analysis: {
      originalInverseSum: inverseSum,
      adjustedInverseSum: inverseSum,
    },
    stopLossScenario: {
      recommended: isViable,
      maxLoss: Math.round(maxLoss),
      minCapitalNeeded: Math.round(fullProtectionNeeded),
      stopLossPercent,
      stakes,
      outcomes,
      totalStaked: Math.round(totalStaked * 100) / 100,
      worstCaseLoss: Math.round(worstCaseLoss),
    },
  };
}

/**
 * Strategy 3: Individual Adjustments (Lowest Stakes)
 * Identifies and adjusts odds with lowest stake requirements (highest odds)
 */
export function suggestIndividualAdjustmentsLowest(odds: number[], capital: number): OddSuggestion {
  const inverseSum = odds.reduce((sum, odd) => sum + (1 / odd), 0);
  const excessRatio = inverseSum - 1;

  // Find LOWEST impact odds (highest odds = lowest stake requirement)
  const oddsWithIndex = odds.map((odd, index) => ({
    odd,
    index,
    weight: 1/odd,
    stake: capital / odd
  }));
  // Sort by weight ASCENDING (lowest weight = highest odds = lowest stake)
  oddsWithIndex.sort((a, b) => a.weight - b.weight);

  const changesNeeded = [];
  const suggestedOdds = [...odds];

  const targetInverseSum = 0.93;
  const totalReductionNeeded = inverseSum - targetInverseSum;

  const numToAdjust = Math.min(2, oddsWithIndex.length);
  let remainingReduction = totalReductionNeeded;

  for (let i = 0; i < numToAdjust && remainingReduction > 0.001; i++) {
    const { odd, index, weight, stake } = oddsWithIndex[i];

    const reductionShare = i === 0 ?
      Math.min(weight * 0.5, remainingReduction * 0.7) :
      Math.min(weight * 0.3, remainingReduction);

    const newWeight = weight - reductionShare;
    const newOdd = 1 / newWeight;

    suggestedOdds[index] = Math.round(newOdd * 100) / 100;

    const actualNewWeight = 1 / suggestedOdds[index];
    const actualReduction = weight - actualNewWeight;

    changesNeeded.push({
      index,
      original: odd,
      suggested: suggestedOdds[index],
      reason: `Low stake requirement (₦${Math.round(stake).toLocaleString()})`,
    });

    remainingReduction -= actualReduction;
  }

  const newInverseSum = suggestedOdds.reduce((sum, odd) => sum + (1 / odd), 0);

  return {
    strategy: 'adjust_individual_lowest',
    viable: newInverseSum <= 0.98,
    suggestedOdds,
    originalOdds: odds,
    explanation: `Adjusted ${changesNeeded.length} specific odd(s) with lowest stake requirements`,
    analysis: {
      originalInverseSum: inverseSum,
      adjustedInverseSum: newInverseSum,
      specificChanges: changesNeeded,
    },
  };
}

/**
 * Main orchestrator - Generates all viable suggestion strategies
 */
export function generateFlexibleDutchSuggestions(
  odds: number[],
  capital: number
): OddSuggestion[] {
  // Check if odds are already viable
  const inverseSum = odds.reduce((sum, odd) => sum + (1 / odd), 0);

  if (inverseSum <= 1) {
    // Already viable, no suggestions needed
    return [];
  }

  const suggestions: OddSuggestion[] = [];

  // Strategy 1: Proportional Scaling (always include)
  const scaledSuggestion = suggestScaledOdds(odds, capital);
  if (scaledSuggestion.viable) {
    suggestions.push(scaledSuggestion);
  }

  // Strategy 2: Individual Adjustments - Highest Stakes (Lowest Odds)
  const individualHighestSuggestion = suggestIndividualAdjustments(odds, capital);
  if (individualHighestSuggestion.viable) {
    suggestions.push(individualHighestSuggestion);
  }

  // Strategy 3: Individual Adjustments - Lowest Stakes (Highest Odds)
  const individualLowestSuggestion = suggestIndividualAdjustmentsLowest(odds, capital);
  if (individualLowestSuggestion.viable) {
    suggestions.push(individualLowestSuggestion);
  }

  return suggestions;
}
