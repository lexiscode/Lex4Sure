import React from 'react';

interface CashoutFormFieldsProps {
    data: {
        initial_stake: string;
        initial_odds: string;
        current_odds: string;
        cashout_offer: string;
        match_progress: number;
        confidence_level: number;
        your_team_score: string;
        opponent_score: string;
    };
    handleInputChange: (field: string, value: string | number) => void;
    validationError?: string | null;
}

const CashoutFormFields: React.FC<CashoutFormFieldsProps> = ({ data, handleInputChange, validationError }) => {
    return (
        <div className="row g-3 p-4 result-box">
            <div className="col-md-4">
                <label className="form-label">Initial Stake (₦)</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    autoFocus
                    className="form-control custom-input "
                    value={data.initial_stake}
                    onChange={e => handleInputChange('initial_stake', e.target.value)}
                />
            </div>
            <div className="col-md-4">
                <label className="form-label">Initial Odds</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    className="form-control custom-input"
                    value={data.initial_odds}
                    onChange={e => handleInputChange('initial_odds', e.target.value)}
                />
            </div>
            <div className="col-md-4">
                <label className="form-label">Current Odds</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    className="form-control custom-input"
                    value={data.current_odds}
                    onChange={e => handleInputChange('current_odds', e.target.value)}
                />
            </div>
            <div className="col-md-4">
                <label className="form-label">Cashout Offer (₦)</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    className={`form-control custom-input ${validationError ? 'is-invalid' : ''}`}
                    value={data.cashout_offer}
                    onChange={e => handleInputChange('cashout_offer', e.target.value)}
                />
                {validationError && <div className="text-danger small mt-1">{validationError}</div>}
            </div>
            <div className="col-md-4">
                <label className="form-label">Match Progress (Minutes)</label>
                <input
                    type="range"
                    min="0"
                    max="120"
                    className="form-range"
                    value={data.match_progress}
                    onChange={e => handleInputChange('match_progress', parseInt(e.target.value))}
                />
                <div className="text-warning small">{data.match_progress} mins</div>
            </div>
            <div className="col-md-4">
                <label className="form-label">Confidence in Team</label>
                <input
                    type="range"
                    min="0"
                    max="100"
                    className="form-range"
                    value={data.confidence_level}
                    onChange={e => handleInputChange('confidence_level', parseInt(e.target.value))}
                />
                <div className="text-warning small">{data.confidence_level}% confident</div>
            </div>
            <div className="d-flex gap-3 justify-content-center">
                <div className="col-md-3">
                    <label className="form-label">Your Team Score</label>
                    <input
                        onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                        type="number"
                        className="form-control custom-input"
                        value={data.your_team_score}
                        onChange={e => handleInputChange('your_team_score', e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <label className="form-label">Opponent Score</label>
                    <input
                        onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                        type="number"
                        className="form-control custom-input"
                        value={data.opponent_score}
                        onChange={e => handleInputChange('opponent_score', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};

export default CashoutFormFields;
