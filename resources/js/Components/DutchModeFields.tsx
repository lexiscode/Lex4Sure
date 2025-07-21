import React from 'react';

interface DutchModeFieldsProps {
    data: {
        capital: string;
        odds: string[];
    };
    setData: (field: string, value: string) => void;
    errors: {
        capital?: string;
    };
    localErrors: {
        capital?: string;
        odds?: string[];
    };
    validate: (field: 'capital' | 'odds', value: string, index?: number) => void;
    handleAddOdd: () => void;
    handleRemoveOdd: (index: number) => void;
    handleOddChange: (index: number, value: string) => void;
}

const DutchModeFields: React.FC<DutchModeFieldsProps> = ({
    data,
    setData,
    errors,
    localErrors,
    validate,
    handleAddOdd,
    handleRemoveOdd,
    handleOddChange,
}) => {
    return (
        <div className="d-flex justify-content-center">
            <div style={{ maxWidth: '600px', width: '100%' }}>
                <div className="mb-4">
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
                    />
                    {(localErrors.capital || errors.capital) && (
                        <div className="invalid-feedback">{localErrors.capital || errors.capital}</div>
                    )}
                </div>

                <hr className="my-4" />

                {data.odds.map((odd, index) => (
                    <div key={index} className="row align-items-center mb-3">
                        <div className="col-md-8">
                            <label className="form-label">Outcome Odd #{index + 1}</label>
                            <input
                                onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                                type="number"
                                step="any"
                                placeholder="Enter odd"
                                className={`form-control custom-input ${localErrors.odds?.[index] ? 'is-invalid' : ''}`}
                                value={odd}
                                onChange={(e) => handleOddChange(index, e.target.value)}
                            />
                            {localErrors.odds?.[index] && (
                                <div className="invalid-feedback">{localErrors.odds[index]}</div>
                            )}
                        </div>
                        <div className="col-md-4 d-flex align-items-end mt-md-4">
                            {data.odds.length > 2 && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveOdd(index)}
                                    className="btn btn-danger btn-sm w-100"
                                >
                                    Remove
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                <div className="text-center">
                    <button
                        type="button"
                        onClick={handleAddOdd}
                        className="btn btn-outline-primary btn-sm my-3"
                    >
                        ➕ Add Another Outcome
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DutchModeFields;
