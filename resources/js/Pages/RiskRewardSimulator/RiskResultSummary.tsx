import React from 'react';
import { RiskCalculationResult, RiskInputData } from '@/types';

const RiskResultSummary = ({ input, result }: { input: RiskInputData; result: RiskCalculationResult }) => {
  return (
    <div className="bg-black p-4 rounded border border-light text-white text-center">
        <h5 className="text-center mb-3">Summary & Recommendation</h5>

        <div className="row">
            <div className="col-md-6 mb-2">
            <p><strong>Capital:</strong> ₦{input.capital.toLocaleString()}</p>
            </div>
            <div className="col-md-6 mb-2">
            <p><strong>Odds Range:</strong> {input.lowOdd} – {input.highOdd}</p>
            </div>
            <div className="col-md-6 mb-2">
            <p><strong>Confidence:</strong> {input.confidence}%</p>
            </div>
            <div className="col-md-6 mb-2">
            <p><strong>Stop-Loss:</strong> {input.stopLoss}%</p>
            </div>
            <div className="col-md-6 mb-2">
            <p><strong>Expected Return:</strong> ₦{result.expectedReturn.toLocaleString()}</p>
            </div>
            <div className="col-md-6 mb-2">
            <p><strong>Max Loss:</strong> ₦{result.maxLoss.toLocaleString()}</p>
            </div>
        </div>

        <p className={`mt-3 fw-bold ${
            result.riskLevel === 'High' ? 'text-danger' :
            result.riskLevel === 'Moderate' ? 'text-warning' :
            'text-success'
        }`}>
            🚦 Risk Level: {result.riskLevel.toUpperCase()}
        </p>
    </div>

  );
};

export default RiskResultSummary;
