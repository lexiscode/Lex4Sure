import React, { useRef } from 'react';
import { BetResult } from '@/types';
import { Tooltip } from 'bootstrap';
import { toPng } from 'html-to-image';

interface ProfitBreakdownProps {
    results: BetResult;
    formatCurrency: (amount: number) => string;
}

const ProfitBreakdown = ({ results, formatCurrency }: ProfitBreakdownProps) => {
    const lowRef = useRef<HTMLDivElement>(null);
    const highRef = useRef<HTMLDivElement>(null);
    const shareRef = useRef<HTMLDivElement>(null);

    const showTooltip = (ref: React.RefObject<HTMLDivElement>, message: string) => {
        if (!ref.current) return;
        const tooltip = new Tooltip(ref.current, {
            title: message,
            placement: 'top',
            trigger: 'manual',
        });
        tooltip.show();
        setTimeout(() => {
            tooltip.hide();
            tooltip.dispose();
        }, 1000);
    };

    const copyToClipboard = (amount: number, ref: React.RefObject<HTMLDivElement>) => {
        navigator.clipboard.writeText(amount.toString()).then(() => {
            showTooltip(ref, 'Copied!');
        });
    };

    const handleShare = async () => {
        if (!shareRef.current) return;
        try {
            const dataUrl = await toPng(shareRef.current);
            const link = document.createElement('a');
            link.download = `lex4sure-mode-${Date.now()}.png`;
            link.href = dataUrl;
            link.click();
        } catch (error) {
            console.error('Error generating image', error);
        }
    };

    return (
        <>
            <div className="text-end mb-3">
                <button className="btn btn-outline-warning btn-sm fw-semibold" onClick={handleShare}>
                    📤 Share / Save
                </button>
            </div>

        <div ref={shareRef} className="p-4 border rounded shadow-sm result-box">

            {results.capital && results.low_odd && results.high_odd && (
                <div className="mb-3 text-center small text-white-50">
                    Capital: ₦{formatCurrency(results.capital)} |
                    Low Odd: {results.low_odd} |
                    High Odd: {results.high_odd}
                </div>
            )}

            {/* First Row - 4 Horizontal Boxes */}
            <div className="row text-center mb-4">
                <div className="col-md-3 mb-3 mb-md-0">
                    <div
                        ref={lowRef}
                        className="stat-box"
                        style={{ cursor: 'pointer' }}
                        onClick={() => copyToClipboard(results.stake_low, lowRef)}
                        data-bs-toggle="tooltip"
                        title="Click to copy"
                    >
                        <p className="label">Stake on LOW ODD</p>
                        <h5 className="value">₦ {formatCurrency(results.stake_low)}</h5>
                    </div>
                </div>

                <div className="col-md-3 mb-3 mb-md-0">
                    <div
                        ref={highRef}
                        className="stat-box"
                        style={{ cursor: 'pointer' }}
                        onClick={() => copyToClipboard(results.stake_high, highRef)}
                        data-bs-toggle="tooltip"
                        title="Click to copy"
                    >
                        <p className="label">Stake on HIGH ODD</p>
                        <h5 className="value">₦ {formatCurrency(results.stake_high)}</h5>
                    </div>
                </div>

                <div className="col-md-3 mb-3 mb-md-0">
                    <div className="stat-box">
                        <p className="label">Return if LOW WINS</p>
                        <h5 className="value">₦ {formatCurrency(results.return_low_win)}</h5>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="stat-box">
                        <p className="label">Return if HIGH WINS</p>
                        <h5 className="value">₦ {formatCurrency(results.return_high_win)}</h5>
                    </div>
                </div>
            </div>

            {/* Second Row - Circular Profit Boxes */}
            <div className="d-flex justify-content-center gap-4 flex-wrap">
                <div className="circle-box">
                    <p className="circle-label">Profit if LOW Wins</p>
                    <h5 className="circle-value">₦ {formatCurrency(results.profit_low_win)}</h5>
                </div>
                <div className="circle-box">
                    <p className="circle-label">Profit if HIGH Wins</p>
                    <h5 className="circle-value">₦ {formatCurrency(results.profit_high_win)}</h5>
                </div>
            </div>

            <div className="text-center mt-4 small text-white">
                Powered by <strong>Lex4Sure</strong> • Bet Safe, Bet Smart ⚽
            </div>
        </div>
        </>
    );
};

export default ProfitBreakdown;
