import React from 'react';

interface FormFieldsProps {
    data: {
        capital: string;
        low_odd: string;
        high_odd: string;
    };
    setData: (field: string, value: string) => void;
    errors: Partial<{
        capital: string;
        low_odd: string;
        high_odd: string;
    }>;
    localErrors: Partial<{
        capital: string;
        low_odd: string;
        high_odd: string;
    }>;
    validate: (field: string, value: string) => void;
    originalOdds: {
        low: number;
        high: number;
    };
}

const DualFormFields = ({ data, setData, errors, localErrors, validate, originalOdds }: FormFieldsProps) => {

    return (
        <div className="row g-4">
            {/* Capital Field */}
            <div className="col-md-4">
                <label className="form-label">Capital (₦)</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    autoFocus
                    placeholder="Enter capital"
                    className={`form-control custom-input ${localErrors.capital || errors.capital ? 'is-invalid' : ''}`}
                    value={data.capital}
                    onChange={(e) => {
                        setData('capital', e.target.value);
                        validate('capital', e.target.value);
                    }}
                    max="500000"
                    min="1"
                />
                {(localErrors.capital || errors.capital) && (
                    <div className="invalid-feedback">
                        {localErrors.capital || errors.capital}
                    </div>
                )}
            </div>

            {/* Low Odd Field */}
            <div className="col-md-4">
                <label className="form-label">Low Odd</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    step="any"
                    placeholder="Enter low odd"
                    className={`form-control custom-input ${localErrors.low_odd || errors.low_odd ? 'is-invalid' : ''}`}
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

            {/* High Odd Field */}
            <div className="col-md-4">
                <label className="form-label">High Odd</label>
                <input
                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                    type="number"
                    step="any"
                    placeholder="Enter high odd"
                    className={`form-control custom-input ${localErrors.high_odd || errors.high_odd ? 'is-invalid' : ''}`}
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
        </div>
    );
};

export default DualFormFields;
