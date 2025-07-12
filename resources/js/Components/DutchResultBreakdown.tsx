import React from 'react';
import { formatCurrency } from '@/Helpers/currency';

interface Stake {
    odd: number;
    stake: number;
}

interface DutchResults {
    capital: number;
    payout: number;
    profit: number;
    roi: string;
    guaranteed: boolean;
    stakes: Stake[];
}

interface DutchResultBreakdownProps {
    results: DutchResults;
    shareRef: React.RefObject<HTMLDivElement>;
    stakeRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
    handleShare: () => void;
    copyToClipboard: (amount: number, index: number) => void;
}

const DutchResultBreakdown: React.FC<DutchResultBreakdownProps> = ({
    results,
    shareRef,
    stakeRefs,
    handleShare,
    copyToClipboard,
}) => {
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
                        Total Outcomes: {results.stakes.length} |
                        ROI: {results.roi}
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

                {/* Profit & Payout */}
                <div className="d-flex justify-content-center gap-4 flex-wrap">
                    <div className="circle-box-stoploss">
                        <p className="circle-label">Expected Payout</p>
                        <h5 className="circle-value">₦ {formatCurrency(results.payout)}</h5>
                    </div>
                    <div className="circle-box-stoploss">
                        <p className="circle-label">Guaranteed Profit</p>
                        <h5 className="circle-value">₦ {formatCurrency(results.profit)}</h5>
                    </div>
                </div>

                <div className="text-center mt-4 small text-white">
                    Powered by <strong>Lex4Sure</strong> • Bet Safe, Bet Smart ⚽
                </div>
            </div>
        </>
    );
};

export default DutchResultBreakdown;
