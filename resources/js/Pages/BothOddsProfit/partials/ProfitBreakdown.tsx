import React from 'react';
import { BetResult } from '@/types';

interface ProfitBreakdownProps {
    results: BetResult;
    formatCurrency: (amount: number) => string;
}

const ProfitBreakdown = ({ results, formatCurrency }: ProfitBreakdownProps) => {
    return (
        <div className="p-4 border rounded shadow-sm result-box">
            {/* First Row - 4 Horizontal Boxes */}
            <div className="row text-center mb-4">
                <div className="col-md-3 mb-3 mb-md-0">
                    <div className="stat-box">
                        <p className="label">Stake on LOW ODD</p>
                        <h5 className="value">₦ {formatCurrency(results.stake_low)}</h5>
                    </div>
                </div>
                <div className="col-md-3 mb-3 mb-md-0">
                    <div className="stat-box">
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
                <div className="circle-box bg-success-subtle">
                    <p className="circle-label">Profit if LOW Wins</p>
                    <h5 className="circle-value text-success">₦ {formatCurrency(results.profit_low_win)}</h5>
                </div>
                <div className="circle-box bg-warning-subtle">
                    <p className="circle-label">Profit if HIGH Wins</p>
                    <h5 className="circle-value text-warning">₦ {formatCurrency(results.profit_high_win)}</h5>
                </div>
            </div>
        </div>
    );
};

export default ProfitBreakdown;
