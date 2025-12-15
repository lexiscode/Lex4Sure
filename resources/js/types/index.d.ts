export interface BetResult {
    capital: number;
    low_odd: number;
    high_odd: number;
    stake_low: number;
    stake_high: number;
    return_low_win: number;
    return_high_win: number;
    profit_low_win: number;
    profit_high_win: number;
    valid: boolean;
    expected_to_win: string;
    expected_odd: number;
    unexpected_odd: number;
    stake_expected: number;
    stake_unexpected: number;
    profit_if_expected_wins: number;
    loss_if_unexpected_wins: number;
    message?: string;
    guaranteed?: boolean;
    overlap?: boolean;
    reason?: string;
}

export interface StopLossResult {
    valid: boolean;
    capital: number;
    low_odd: number;
    high_odd: number;
    max_stop_loss: number;
    expected_to_win: string;
    expected_odd: number;
    unexpected_odd: number;
    stake_expected: number;
    stake_unexpected: number;
    profit_if_expected_wins: number;
    loss_if_unexpected_wins: number;
    stop_loss_min: number,
    stop_loss_max: number,
    gross_if_expected_wins: number,
    gross_if_unexpected_wins: number,
    reason?: string;
}

export interface BetStake {
    id: number;
    bet_id: number;
    stake: number;
    bet_type: string;
    odd: number;
    expected_win: string[];
    stoploss: string;
}

export interface Bet {
    id: number;
    punter_id?: number;
    punter_username: string;
    home_team: string;
    away_team: string;
    league_title: string;
    date_time: string;
    result: string | null;
    total_stake: number;
    gross_profit?: number | null;
    bet_stakes: BetStake[];
}

export interface Punter {
    id: number;
    first_name: string;
    last_name: string;
    username: string;
    bio?: string;
    avatar_url?: string;
    created_at: string;
    subscriber_count?: number;
    bets_count?: number,
    avg_win_rate?: number;
    bets?: Bet[];
}

export interface PaginatedPunters {
    data: Punter[];
    next_page_url: string | null;
    prev_page_url: string | null;
    total: number;
    per_page: number;
}

export interface Stake {
    odd: number;
    stake: number;
    payout: number;
}

export interface DutchModeResults {
    capital: number;
    payout: number;
    profit: number;
    roi: string;
    guaranteed: boolean;
    stakes: Stake[];
    reason?: string;
    min_payout?: number;
    max_payout?: number;
    variance?: number;
    total_staked: number;
    unallocated: number;
    suggestions?: FlexibleDutchSuggestionData;
}

export interface FlexibleDutchSuggestionData {
    can_suggest: boolean;
    original_odds: number[];
    capital: number;
    total_staked: number;
    inverse_sum: number;
}

export interface OddSuggestion {
    strategy: 'scale_all' | 'adjust_individual' | 'adjust_individual_lowest' | 'stop_loss_integration';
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
        stopLossPercent?: number;
        stakes?: number[];
        outcomes?: Array<{
            odd: number;
            stake: number;
            payout: number;
            profit: number;
            loss: number;
            isProfit: boolean;
        }>;
        totalStaked?: number;
        worstCaseLoss?: number;
    };
}

export interface RiskInputData {
  capital: number;
  lowOdd: number;
  highOdd: number;
  confidence: number;
  stopLoss: number;
}

export interface RiskCalculationResult {
  maxLoss: number;
  expectedReturn: number;
  riskLevel: 'Safe' | 'Moderate' | 'High';
  dataForChart: { label: string; value: number }[];
}

