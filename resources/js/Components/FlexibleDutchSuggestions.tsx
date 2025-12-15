import React, { useState } from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import { OddSuggestion } from '@/types';
import { formatCurrency } from '@/Helpers/currency';

interface Props {
    originalOdds: number[];
    capital: number;
    suggestions: OddSuggestion[];
    onApplySuggestion: (suggestedOdds: number[]) => void;
}

const FlexibleDutchSuggestions: React.FC<Props> = ({
    originalOdds,
    capital,
    suggestions,
    onApplySuggestion,
}) => {
    const [activeKey, setActiveKey] = useState<string>('strategy-0');

    // Ensure odds are numbers (convert from strings if needed)
    const parsedOriginalOdds = originalOdds.map(odd => typeof odd === 'string' ? parseFloat(odd) : odd);

    if (!suggestions || suggestions.length === 0) {
        return null;
    }

    const getStrategyTitle = (strategy: string): string => {
        switch (strategy) {
            case 'scale_all':
                return 'Strategy 1: Scale All Odds';
            case 'adjust_individual':
                return 'Strategy 2: Adjust Highest Stakes';
            case 'adjust_individual_lowest':
                return 'Strategy 3: Adjust Lowest Stakes';
            case 'stop_loss_integration':
                return 'Strategy 4: Stop-Loss Strategy';
            default:
                return 'Strategy';
        }
    };

    const getStrategyIcon = (strategy: string): string => {
        switch (strategy) {
            case 'scale_all':
                return '📊';
            case 'adjust_individual':
                return '🎯';
            case 'adjust_individual_lowest':
                return '🔽';
            case 'stop_loss_integration':
                return '🛡️';
            default:
                return '💡';
        }
    };

    const calculatePercentageChange = (original: number, suggested: number): string => {
        const change = ((suggested - original) / original) * 100;
        return change >= 0 ? `+${change.toFixed(1)}%` : `${change.toFixed(1)}%`;
    };

    return (
        <div className="mt-4 mb-4">
            {/* Header */}
            <div className="alert alert-info text-center">
                <h5 className="mb-2">💡 Suggestions to Make This Combination Work</h5>
                <p className="mb-0 small">
                    Your current odds require ₦{formatCurrency(suggestions[0]?.capitalImpact?.originalRequirement || 0)}
                    but you only have ₦{formatCurrency(capital)} capital. Here are ways to fix this:
                </p>
            </div>

            {/* Tabbed Strategies */}
            <div className="card shadow-sm">
                <div className="card-body">
                    <Tabs
                        id="suggestion-strategies"
                        activeKey={activeKey}
                        onSelect={(k) => setActiveKey(k || 'strategy-0')}
                        className="mb-3"
                    >
                        {suggestions.map((suggestion, index) => (
                            <Tab
                                key={index}
                                eventKey={`strategy-${index}`}
                                title={
                                    <span>
                                        {getStrategyIcon(suggestion.strategy)}{' '}
                                        {suggestion.strategy === 'scale_all' ? 'Scale All' :
                                         suggestion.strategy === 'adjust_individual' ? 'Highest Stakes' :
                                         suggestion.strategy === 'adjust_individual_lowest' ? 'Lowest Stakes' :
                                         'Stop-Loss'}
                                    </span>
                                }
                            >
                                <div className="p-3">
                                    {/* Strategy Title and Explanation */}
                                    <h6 className="text-brand fw-bold mb-3">
                                        {getStrategyTitle(suggestion.strategy)}
                                    </h6>
                                    <p className="text-muted small mb-4">
                                        {suggestion.explanation}
                                    </p>

                                    {/* Before/After Comparison Table */}
                                    {suggestion.strategy !== 'stop_loss_integration' ? (
                                        <div className="table-responsive mb-4">
                                            <table className="table table-sm table-bordered">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th className="text-center">#</th>
                                                        <th className="text-center">Before</th>
                                                        <th className="text-center">→</th>
                                                        <th className="text-center">After</th>
                                                        <th className="text-center">Change</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {parsedOriginalOdds.map((originalOdd, idx) => {
                                                        const rawSuggestedOdd = suggestion.suggestedOdds[idx];
                                                        const suggestedOdd = typeof rawSuggestedOdd === 'string' ? parseFloat(rawSuggestedOdd) : rawSuggestedOdd;
                                                        const change = calculatePercentageChange(originalOdd, suggestedOdd);
                                                        const isChanged = Math.abs(suggestedOdd - originalOdd) > 0.01;

                                                        return (
                                                            <tr key={idx} className={isChanged ? 'table-warning' : ''}>
                                                                <td className="text-center fw-bold">Odd #{idx + 1}</td>
                                                                <td className="text-center">{originalOdd.toFixed(2)}</td>
                                                                <td className="text-center">→</td>
                                                                <td className="text-center fw-bold text-success">
                                                                    {suggestedOdd.toFixed(2)}
                                                                </td>
                                                                <td className="text-center">
                                                                    <span className={isChanged ? 'badge bg-warning text-dark' : 'text-muted'}>
                                                                        {change}
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        /* Stop-Loss Scenario Display */
                                        <div>
                                            <div className="alert alert-warning mb-4">
                                                <h6 className="fw-bold">📋 Stop-Loss Summary:</h6>
                                                <ul className="mb-0">
                                                    <li>Stop-Loss Percentage: <strong>{suggestion.stopLossScenario?.stopLossPercent || 20}%</strong></li>
                                                    <li>Maximum acceptable loss: <strong>₦{formatCurrency(suggestion.stopLossScenario?.maxLoss || 0)}</strong></li>
                                                    <li>Total to stake: <strong>₦{formatCurrency(suggestion.stopLossScenario?.totalStaked || 0)}</strong></li>
                                                    <li>Worst-case loss: <strong>₦{formatCurrency(suggestion.stopLossScenario?.worstCaseLoss || 0)}</strong></li>
                                                </ul>
                                            </div>

                                            {/* Stake Breakdown Table */}
                                            {suggestion.stopLossScenario?.outcomes && (
                                                <div className="table-responsive mb-4">
                                                    <h6 className="fw-bold mb-3">💰 Stake & Outcome Breakdown:</h6>
                                                    <table className="table table-sm table-bordered">
                                                        <thead className="table-light">
                                                            <tr>
                                                                <th className="text-center">Odd</th>
                                                                <th className="text-center">Stake</th>
                                                                <th className="text-center">Payout if Wins</th>
                                                                <th className="text-center">Profit/Loss</th>
                                                                <th className="text-center">Result</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {suggestion.stopLossScenario.outcomes.map((outcome, idx) => {
                                                                const odd = typeof outcome.odd === 'string' ? parseFloat(outcome.odd) : outcome.odd;
                                                                return (
                                                                    <tr key={idx}>
                                                                        <td className="text-center fw-bold">{odd.toFixed(2)}</td>
                                                                        <td className="text-center">₦{formatCurrency(outcome.stake)}</td>
                                                                        <td className="text-center">₦{formatCurrency(outcome.payout)}</td>
                                                                        <td className={`text-center fw-bold ${outcome.isProfit ? 'text-success' : 'text-danger'}`}>
                                                                            {outcome.isProfit ? '+' : '-'}₦{formatCurrency(Math.abs(outcome.isProfit ? outcome.profit : outcome.loss))}
                                                                        </td>
                                                                        <td className="text-center">
                                                                            {outcome.isProfit ? (
                                                                                <span className="badge bg-success">Profit</span>
                                                                            ) : (
                                                                                <span className="badge bg-danger">Loss</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Capital Impact Summary */}
                                    {suggestion.capitalImpact && (
                                        <div className="row g-3 mb-4">
                                            <div className="col-md-4">
                                                <div className="border rounded p-3 text-center">
                                                    <p className="small text-muted mb-1">Original Requirement</p>
                                                    <h6 className="text-danger mb-0">
                                                        ₦{formatCurrency(suggestion.capitalImpact.originalRequirement)}
                                                    </h6>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="border rounded p-3 text-center">
                                                    <p className="small text-muted mb-1">Adjusted Requirement</p>
                                                    <h6 className="text-success mb-0">
                                                        ₦{formatCurrency(suggestion.capitalImpact.adjustedRequirement)}
                                                    </h6>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="border rounded p-3 text-center bg-success bg-opacity-10">
                                                    <p className="small text-muted mb-1">Savings</p>
                                                    <h6 className="text-success mb-0">
                                                        ₦{formatCurrency(suggestion.capitalImpact.savings)}
                                                    </h6>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Individual Changes Details */}
                                    {suggestion.analysis.specificChanges && suggestion.analysis.specificChanges.length > 0 && (
                                        <div className="alert alert-light mb-4">
                                            <h6 className="fw-bold mb-2">🎯 Specific Changes Recommended:</h6>
                                            <ul className="mb-0">
                                                {suggestion.analysis.specificChanges.map((change, idx) => {
                                                    const original = typeof change.original === 'string' ? parseFloat(change.original) : change.original;
                                                    const suggested = typeof change.suggested === 'string' ? parseFloat(change.suggested) : change.suggested;
                                                    return (
                                                        <li key={idx}>
                                                            <strong>Odd #{change.index + 1}:</strong> Change from{' '}
                                                            <span className="text-danger">{original.toFixed(2)}</span> to{' '}
                                                            <span className="text-success fw-bold">{suggested.toFixed(2)}</span>
                                                            {' '}({change.reason})
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Apply Button */}
                                    <div className="text-center">
                                        <button
                                            className="btn btn-brand btn-lg px-5"
                                            onClick={() => onApplySuggestion(suggestion.suggestedOdds)}
                                        >
                                            ✨ Apply This Suggestion
                                        </button>
                                    </div>

                                    {/* Analysis Footer */}
                                    <div className="mt-4 text-center small text-muted">
                                        <p className="mb-0">
                                            Inverse Sum: {suggestion.analysis.originalInverseSum.toFixed(4)} → {suggestion.analysis.adjustedInverseSum.toFixed(4)}
                                            {suggestion.analysis.scalingFactor && (
                                                <> | Scaling Factor: {suggestion.analysis.scalingFactor.toFixed(2)}×</>
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </Tab>
                        ))}
                    </Tabs>
                </div>
            </div>
        </div>
    );
};

export default FlexibleDutchSuggestions;
