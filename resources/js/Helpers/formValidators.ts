type Field = 'capital' | 'low_odd' | 'high_odd';

interface ValidationData {
    capital: string;
    low_odd: string;
    high_odd: string;
}

type SetLocalErrorsFn = React.Dispatch<React.SetStateAction<Partial<ValidationData>>>;

export const validateTwoOddsField = (
    field: Field,
    value: string,
    setLocalErrors: SetLocalErrorsFn
) => {
    const errors: Partial<ValidationData> = {};

    if (field === 'capital') {
        if (!value) errors.capital = 'Capital is required';
        else if (isNaN(Number(value))) errors.capital = 'Capital must be a valid number';
        else if (parseFloat(value) < 1) errors.capital = 'Capital must be at least 1';
        else if (parseFloat(value) > 500000) errors.capital = 'Capital must not exceed ₦500,000';
    }

    if (field === 'low_odd') {
        if (!value) errors.low_odd = 'Low odd is required';
        else if (isNaN(Number(value))) errors.low_odd = 'Low odd must be a valid number';
        else if (parseFloat(value) <= 1) errors.low_odd = 'Low odd must be greater than 1';
    }

    if (field === 'high_odd') {
        if (!value) errors.high_odd = 'High odd is required';
        else if (isNaN(Number(value))) errors.high_odd = 'High odd must be a valid number';
        else if (parseFloat(value) <= 1) errors.high_odd = 'High odd must be greater than 1';
    }

    setLocalErrors((prev) => ({ ...prev, [field]: errors[field] }));
};
