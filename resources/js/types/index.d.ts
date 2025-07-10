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
    message?: string;
    guaranteed?: boolean;
    overlap?: boolean;
    reason?: string;
}
