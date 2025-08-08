import React from 'react';
import { formatCurrency } from '@/Helpers/currency';

interface StopLossModeFieldsProps {
    data: {
        capital: string;
        low_odd: string;
        high_odd: string;
        expected_to_win: string;
        max_stop_loss: string;
    };
    setData: (field: string, value: string) => void;
    errors: Partial<Record<string, string>>;
    localErrors: Partial<Record<string, string>>;
    validate: (field: string, value: string) => void;
    results?: {
        stop_loss_min?: number;
        stop_loss_max?: number;
    };
}

const StopLossModeFields = ({
    data,
    setData,
    errors,
    localErrors,
    validate,
    results,
}: StopLossModeFieldsProps) => {
    return (
        <div className="row g-4">
            {/* Capital */}
            <div className="col-md-4">
                <label className="form-label">Capital (₦)</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    autoFocus
                    className={`form-control custom-input ${localErrors.capital || errors.capital ? 'is-invalid' : ''}`}
                    placeholder="Enter capital"
                    value={data.capital}
                    onChange={(e) => {
                        setData('capital', e.target.value);
                        validate('capital', e.target.value);
                    }}
                />
                {(localErrors.capital || errors.capital) && (
                    <div className="invalid-feedback">
                        {localErrors.capital || errors.capital}
                    </div>
                )}
            </div>

            {/* Low Odd */}
            <div className="col-md-4">
                <label className="form-label">Low Odd</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    step="any"
                    className={`form-control custom-input ${localErrors.low_odd || errors.low_odd ? 'is-invalid' : ''}`}
                    placeholder="Enter low odd"
                    value={data.low_odd}
                    onChange={(e) => {
                        setData('low_odd', e.target.value);
                        validate('low_odd', e.target.value);
                    }}
                />
                {(localErrors.low_odd || errors.low_odd) && (
                    <div className="invalid-feedback">
                        {localErrors.low_odd || errors.low_odd}
                    </div>
                )}
            </div>

            {/* High Odd */}
            <div className="col-md-4">
                <label className="form-label">High Odd</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    step="any"
                    className={`form-control custom-input ${localErrors.high_odd || errors.high_odd ? 'is-invalid' : ''}`}
                    placeholder="Enter high odd"
                    value={data.high_odd}
                    onChange={(e) => {
                        setData('high_odd', e.target.value);
                        validate('high_odd', e.target.value);
                    }}
                />
                {(localErrors.high_odd || errors.high_odd) && (
                    <div className="invalid-feedback">
                        {localErrors.high_odd || errors.high_odd}
                    </div>
                )}
            </div>

            {/* Expected Outcome */}
            <div className="col-md-6">
                <label className="form-label">Expected to Win</label>
                <select
                    className="form-select custom-input"
                    value={data.expected_to_win}
                    onChange={(e) => setData('expected_to_win', e.target.value)}
                >
                    <option value="low">Low Odd</option>
                    <option value="high">High Odd</option>
                </select>
            </div>

            {/* Max Stop Loss */}
            <div className="col-md-6">
                <label className="form-label">Max Stop Loss (-₦)</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    className={`form-control custom-input ${localErrors.max_stop_loss || errors.max_stop_loss ? 'is-invalid' : ''}`}
                    placeholder="How much are you willing to lose if your expected bet fails?"
                    value={data.max_stop_loss}
                    onChange={(e) => setData('max_stop_loss', e.target.value)}
                />
                {results?.stop_loss_min && results?.stop_loss_max && (
                    <div className="form-text text-danger small">
                        Acceptable range: ₦{formatCurrency(results.stop_loss_min)} – ₦{formatCurrency(results.stop_loss_max)}
                    </div>
                )}
                {(localErrors.max_stop_loss || errors.max_stop_loss) && (
                    <div className="invalid-feedback">
                        {localErrors.max_stop_loss || errors.max_stop_loss}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StopLossModeFields;
