import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import InnerLayout from '@/Layouts/InnerLayout';
import CountdownTimer from '@/Components/CountdownTimer';
import StopLossResultBreakdown from '@/Components/StopLossResultBreakdown';
import { formatCurrency } from '@/Helpers/currency';
import { validateTwoOddsField } from '@/Helpers/formValidators';
import { Link } from '@inertiajs/react';
import { StopLossResult } from '@/types';
import '../../../css/betCal.css';
import StopLossModeFields from '@/Components/StopLossModeFields';

interface StopLossModeProps {
    results?: StopLossResult;
    subscription_expiry?: string;
}

const StopLossMode = ({ results, subscription_expiry }: StopLossModeProps) => {
    const [localErrors, setLocalErrors] = React.useState<Partial<typeof data>>({});

    const { data, setData, post, errors } = useForm({
        capital: '',
        low_odd: '',
        high_odd: '',
        expected_to_win: 'low',
        max_stop_loss: '',
    });

    const validate = (field: string, value: string) => {
        validateTwoOddsField(field as 'capital' | 'low_odd' | 'high_odd', value, setLocalErrors);
    };

    React.useEffect(() => {
        const { capital, low_odd, high_odd, expected_to_win } = data;
        const capitalNum = parseFloat(capital);
        const lowOddNum = parseFloat(low_odd);
        const highOddNum = parseFloat(high_odd);

        if (capitalNum && lowOddNum && highOddNum) {
            const unexpectedOdd = expected_to_win === 'low' ? highOddNum : lowOddNum;
            const stakeUnexpected = capitalNum / unexpectedOdd;
            const maxStopLoss = stakeUnexpected * (unexpectedOdd - 1);
            setData('max_stop_loss', maxStopLoss.toFixed(2));
        }
    }, [data.capital, data.low_odd, data.high_odd, data.expected_to_win]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (data.capital && data.low_odd && data.high_odd && data.max_stop_loss) {
            post(route('stop-loss-mode.calculate'), { preserveScroll: true });
        }
    };

    return (
        <InnerLayout>
            <Head title='Stop-Loss Mode' />
            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}
            
            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                {/* Risk-Reward Simulator Button */}
                <Link
                    href={route('risk-reward-simulator.index')}
                    className="btn btn-outline-light d-flex align-items-center gap-2 px-3 py-2"
                    title="Risk-Reward Simulator"
                >
                    🧠
                    <span className="d-none d-md-inline">Try Simulator!</span>
                </Link>

                {/* 💸 Cashout Helper Button */}
                <Link
                    href={route('cashout.index')}
                    className="btn btn-outline-warning d-flex align-items-center gap-2 px-3 py-2"
                    title="Cashout Helper"
                >
                    💸
                    <span className="d-none d-md-inline">Cashout Helper</span>
                </Link>

                {/* Logout Button */}
                <button
                    onClick={() => post(route('logout'))}
                    className="btn btn-logout-icon d-flex align-items-center gap-2"
                    title="Logout"
                >
                    <LogOut size={20} strokeWidth={2.5} />
                    <span className="d-none d-md-inline">Logout</span>
                </button>
            </div>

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
                <h1 className="mb-3 fw-bold display-4 text-center">
                    <span className="brand-highlight">Lex4Sure</span> Odds
                </h1>
                <h5 className="text-center mb-5">(Stop-Loss Mode)</h5>

                <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box">
                    <StopLossModeFields
                        data={data}
                        setData={setData}
                        errors={errors}
                        localErrors={localErrors}
                        validate={validate}
                        results={results}
                    />
                    <button type="submit" style={{ display: 'none' }}></button>
                </form>

                {!results?.valid && results?.reason && (
                    <div className="alert alert-danger mt-4 shadow-sm">
                        ⚠️ {results.reason}
                    </div>
                )}

                {results?.valid === true && results?.reason && (
                    <div className="alert mt-4 shadow-sm alert-success">
                        {results.reason}
                    </div>
                )}

                {results?.valid && (
                    <div className="mt-5">
                        <h4 className="text-center text-success mb-4">🔥Result Breakdown🔥</h4>
                        <StopLossResultBreakdown results={results} formatCurrency={formatCurrency} />
                    </div>
                )}

                <div className="d-flex flex-wrap justify-content-center gap-3 mt-5 pb-5 text-center">
                    <Link href={route('safe-mode.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                        🔄 Safe Mode
                    </Link>
                    <Link href={route('both-odds-profit.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                        🔄 Dual-Profit Mode
                    </Link>
                    <Link href={route('stop-loss-mode.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                        🔄 Stop-Loss Mode
                    </Link>
                    <Link href={route('dutch-mode.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                        🔄 Dutch Mode
                    </Link>
                </div>

                {/* Social Media Icons */}
                <div className="d-flex gap-3 justify-content-center">
                    <a href="https://twitter.com/" target="_blank" className="text-light fs-4"><i className="bi bi-twitter"></i></a>
                    <a href="https://facebook.com/" target="_blank" className="text-light fs-4"><i className="bi bi-facebook"></i></a>
                    <a href="https://instagram.com/" target="_blank" className="text-light fs-4"><i className="bi bi-instagram"></i></a>
                    <a href="https://instagram.com/" target="_blank" className="text-light fs-4"><i className="bi bi-whatsapp"></i></a>
                </div>

            </div>
        </InnerLayout>
    );
};

export default StopLossMode;
