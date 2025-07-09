import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import { BetResult } from '@/types';
import { Link } from '@inertiajs/react';
import InnerLayout from '../../Layouts/InnerLayout';
import '../../../css/betCal.css';
import FormFields from './partials/FormFields';
import ProfitBreakdown from './partials/ProfitBreakdown';
import { validateTwoOddsField} from '@/Helpers/formValidators';
import { formatCurrency } from '@/Helpers/currency';


interface BothOddsProfitProps {
    results?: BetResult;
}

const BothOddsProfit = ({ results }: BothOddsProfitProps) => {
    const [localErrors, setLocalErrors] = React.useState<Partial<typeof data>>({});

    const { data, setData, post, errors } = useForm({
        capital: '',
        low_odd: '',
        high_odd: '',
    });

    const validate = (field: string, value: string) => {
        validateTwoOddsField(field as 'capital' | 'low_odd' | 'high_odd', value, setLocalErrors);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (data.capital && data.low_odd && data.high_odd) {
            post(route('both-odds-profit.calculate'), { preserveScroll: true });
        }
    };

    return (
        <InnerLayout>
            <Head title='Dashboard' />
            <div className="container py-5 bet-calculator">

            <h1 className="display-5 text-center mb-3 gradient-header">Lex4Sure Odds</h1>
            <h5 className="text-center mb-5">(Dual Mode)</h5>

                {/* This component handles the form fields section*/}
                <form onSubmit={handleSubmit} className="shadow-sm p-4 bg-white rounded-4">
                    <FormFields
                        data={data}
                        setData={setData}
                        errors={errors}
                        localErrors={localErrors}
                        validate={validate}
                    />
                    <button type="submit" style={{ display: 'none' }}></button>
                </form>


                {typeof results?.guaranteed !== 'undefined' && (
                    <div className={`alert mt-4 shadow-sm ${results.guaranteed ? 'alert-success' : 'alert-danger'}`}>
                        {results.guaranteed
                            ? '🎉 Yaayy!!! This combination guarantees a profit regardless of outcome!'
                            : '❌ Odds too far apart : kindly increase your dual-mode gap with your coins or use mono-mode strategy instead.'}
                    </div>
                )}

                {!results?.guaranteed && results?.reason === 'no_overlap' && (
                    <div className="alert alert-danger">
                        <strong>Calculation Failed:</strong> {results.message}
                    </div>
                )}

                {/* This component handles the profit breakdown section*/}
                {results?.guaranteed && (
                    <div className="mt-5">
                        <h4 className="text-center text-success mb-4">Guaranteed Profit Breakdown</h4>
                        <ProfitBreakdown results={results} formatCurrency={formatCurrency} />
                    </div>
                )}

                <div className="text-center mt-5">
                    <Link href={route('both-odds-profit.index')} className="btn btn-brand px-4 py-2 mx-5 rounded-pill fw-bold">
                        🔄 Refresh
                    </Link>
                    <Link href={route('two-odds.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                        🥇 Mono Mode
                    </Link>
                </div>

            </div>
        </InnerLayout>

    );
};

export default BothOddsProfit;
