import React, { useEffect } from 'react';
import { useForm, Head, usePage } from '@inertiajs/react';
import { BetResult } from '@/types';
import { Link } from '@inertiajs/react';
import InnerLayout from '../../Layouts/InnerLayout';
import '../../../css/betCal.css';
import FormFields from '@/Components/FormFields';
import ProfitBreakdown from '@/Components/ProfitBreakdown';
import { validateTwoOddsField} from '@/Helpers/formValidators';
import { formatCurrency } from '@/Helpers/currency';
import { User } from 'lucide-react';
import CountdownTimer from '@/Components/CountdownTimer';
import { toast } from 'react-toastify';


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

    // toast message
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    return (
        <InnerLayout>
            <Head title='Dual-Profit Mode' />
            {/* Top Left Countdown */}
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

                {/* Profile Button */}
                <Link
                    href={route('user-dashboard.index')}
                    className="btn btn-outline-info d-flex align-items-center gap-2"
                    title="View/Edit Profile"
                >
                    <User size={20} strokeWidth={2.5} />
                    <span className="d-none d-md-inline">Profile</span>
                </Link>
            </div>

            <div className="container py-5 bet-calculator">
                <h1 className="mb-3 fw-bold display-4 text-center"><span className="brand-highlight">Lex4Sure</span> Odds</h1>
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

export default BothOddsProfit;
