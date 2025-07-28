import React from 'react';
import { formatCurrency } from '@/Helpers/currency';

interface Stake {
    odd: number;
    stake: number;
    payout: number;
}

interface DutchResults {
    capital: number;
    guaranteed: boolean;
    stakes: Stake[];
    total_staked: number;
    unallocated: number;
}

interface Props {
    results: DutchResults;
    shareRef: React.RefObject<HTMLDivElement>;
    stakeRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
    handleShare: () => void;
    copyToClipboard: (amount: number, index: number) => void;
}

const FlexibleDutchResultBreakdown: React.FC<Props> = ({
    results,
    shareRef,
    stakeRefs,
    handleShare,
    copyToClipboard,
}) => {
    const totalPayout = results.stakes.map(s => s.payout);

    return (
        <>
            <div className="text-end mb-3">
                <button className="btn btn-outline-warning btn-sm fw-semibold" onClick={handleShare}>
                    📤 Share / Save
                </button>
            </div>

            <div ref={shareRef} className="p-4 border rounded shadow-sm result-box">
                {results.capital && results.stakes?.length > 0 && (
                    <div className="mb-3 text-center small text-white-50">
                        Capital: ₦{formatCurrency(results.capital)} |
                        Total Outcomes: {results.stakes.length}
                    </div>
                )}

                {/* Stake Boxes */}
                <div className="d-flex flex-wrap justify-content-center gap-4 mb-4">
                    {results.stakes.map((stake, index) => (
                        <div
                            key={index}
                            ref={(el) => (stakeRefs.current[index] = el)}
                            className="stat-box text-center"
                            style={{ width: '220px', cursor: 'pointer' }}
                            onClick={() => copyToClipboard(stake.stake, index)}
                            data-bs-toggle="tooltip"
                            title="Click to copy"
                        >
                            <p className="label">Stake on Odd {stake.odd}</p>
                            <h5 className="value">₦ {formatCurrency(stake.stake)}</h5>
                        </div>
                    ))}
                </div>

                {/* Profit Summary */}
                <div className="d-flex justify-content-center gap-4 flex-wrap">
                    <div className="circle-box-stoploss">
                        <p className="circle-label">Total Staked</p>
                        <h5 className="circle-value">₦ {formatCurrency(results.total_staked)}</h5>
                    </div>
                    <div className="circle-box-stoploss">
                        <p className="circle-label">Remaining Capital</p>
                        <h5 className="circle-value">₦ {formatCurrency(results.unallocated)}</h5>
                    </div>
                </div>

                {/* Capital Protection Badge */}
                <div className="text-center mt-4 small">
                    {results.guaranteed ? (
                        <span className="badge bg-success p-2 px-3">🛡️ Capital Fully Protected</span>
                    ) : (
                        <span className="badge bg-warning text-dark p-2 px-3">⚠️ Some Outcomes May Break Even Only</span>
                    )}
                </div>

                <div className="text-center mt-3 small text-white">
                    Powered by <strong>Lex4Sure</strong> • Bet Safe, Bet Smart ⚽
                </div>
            </div>
        </>
    );
};

export default FlexibleDutchResultBreakdown;
