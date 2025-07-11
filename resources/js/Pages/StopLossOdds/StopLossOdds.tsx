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

interface StopLossProps {
    results?: StopLossResult;
    subscription_expiry?: string;
}

const StopLossOdds = ({ results, subscription_expiry }: StopLossProps) => {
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
            post(route('stop-loss-odds.calculate'), { preserveScroll: true });
        }
    };

    return (
        <InnerLayout>
            <Head title='Stop-Loss Mode' />
            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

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
                    <span className="brand-highlight">Lexis4Sure</span> Odds
                </h1>
                <h5 className="text-center mb-5">(Stop-Loss Mode)</h5>

                <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box">
                    <div className="row g-4">
                        {/* Capital */}
                        <div className="col-md-4">
                            <label className="form-label">Capital (₦)</label>
                            <input
                                type="number"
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
                                type="number"
                                className={`form-control custom-input ${localErrors.max_stop_loss || errors.max_stop_loss ? 'is-invalid' : ''}`}
                                placeholder="The max. loss you can encounter for assured profit in your expected odd"
                                value={data.max_stop_loss}
                                readOnly
                            />
                            {(localErrors.max_stop_loss || errors.max_stop_loss) && (
                                <div className="invalid-feedback">
                                    {localErrors.max_stop_loss || errors.max_stop_loss}
                                </div>
                            )}
                        </div>
                    </div>
                    <button type="submit" style={{ display: 'none' }}></button>
                </form>

                {results?.valid && (
                    <div className="mt-5">
                        <h4 className="text-center text-success mb-4">Stop-Loss Bet Strategy</h4>
                        <StopLossResultBreakdown results={results} formatCurrency={formatCurrency} />
                    </div>
                )}

                {!results?.valid && results?.reason && (
                    <div className="alert alert-danger mt-4 shadow-sm">
                        ⚠️ {results.reason === 'Invalid stop-loss or capital'
                            ? 'Invalid input. Try adjusting your capital or stop-loss amount.'
                            : 'Could not calculate a valid stake split for this setup.'}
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

export default StopLossOdds;
