import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import { BetResult } from '@/types';
import { Link } from '@inertiajs/react';
import InnerLayout from '../../Layouts/InnerLayout';
import '../../../css/betCal.css';
import FormFields from '@/Components/FormFields';
import ProfitBreakdown from '@/Components/ProfitBreakdown';
import { validateTwoOddsField} from '@/Helpers/formValidators';
import { formatCurrency } from '@/Helpers/currency';
import { LogOut } from 'lucide-react';
import CountdownTimer from '@/Components/CountdownTimer';


interface BothOddsProfitProps {
    results?: BetResult;
    subscription_expiry?: string;
}

const BothOddsProfit = ({ results, subscription_expiry  }: BothOddsProfitProps) => {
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
            <Head title='Dual-Profit Mode' />
            {/* Top Left Countdown */}
            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            {/* Logout Button */}
            <div className="position-absolute top-0 end-0 p-4 z-3">
                <button
                    onClick={() => post(route('logout'))}
                    className="btn btn-logout-icon d-flex align-items-center gap-2"
                    title="Logout"
                >
                    <LogOut size={20} strokeWidth={2.5} />
                    <span className="d-none d-md-inline">Logout</span>
                </button>
            </div>

            <div className="container py-5 bet-calculator">
            <h1 className="mb-3 fw-bold display-4 text-center"><span className="brand-highlight">Lexis4Sure</span> Odds</h1>
            <h5 className="text-center mb-5">(Dual-Profit Mode)</h5>

                {/* This component handles the form fields section*/}
                <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box">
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

                {!results?.overlap && results?.reason === 'no_overlap' && (
                    <div className="alert mt-4 shadow-sm alert-danger">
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
                    <Link href={route('two-odds.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold mx-3">
                        🔄 Mono Mode
                    </Link>
                    <Link href={route('both-odds-profit.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold mx-3">
                        🔄 Dual-Profit Mode
                    </Link>
                    <Link href={route('stop-loss-odds.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                        🔄 Stop-Loss Mode
                    </Link>
                </div>

            </div>
        </InnerLayout>

    );
};

export default BothOddsProfit;
