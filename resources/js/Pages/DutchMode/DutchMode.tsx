import React, { useRef, useState } from 'react';
import { useForm, Head } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import CountdownTimer from '@/Components/CountdownTimer';
import { formatCurrency } from '@/Helpers/currency';
import { Link } from '@inertiajs/react';
import { Tooltip } from 'bootstrap';
import { toPng } from 'html-to-image';
import { validateDutchField } from '@/Helpers/formValidators';

interface Stake {
    odd: number;
    stake: number;
}

interface DutchResults {
    capital: number;
    payout: number;
    profit: number;
    roi: string;
    guaranteed: boolean;
    stakes: Stake[];
    reason?: string;
    min_payout?: number;
    max_payout?: number;
    variance?: number;
}

interface DutchModeProps {
    results?: DutchResults;
    subscription_expiry?: string;
}

const DutchMode = ({ results, subscription_expiry }: DutchModeProps) => {
    const shareRef = useRef<HTMLDivElement>(null);

    const { data, setData, post, errors } = useForm({
        capital: '',
        odds: [''],
    });

    const [localErrors, setLocalErrors] = useState<{ capital?: string; odds?: string[] }>({ odds: [] });
    const validate = (field: 'capital' | 'odds', value: string, index?: number) => {
        validateDutchField(field, value, setLocalErrors, index);
    };

    const handleAddOdd = () => {
        setData('odds', [...data.odds, '']);
    };

    const handleRemoveOdd = (index: number) => {
        const updatedOdds = [...data.odds];
        updatedOdds.splice(index, 1);
        setData('odds', updatedOdds);

        // Clean up corresponding validation error
        const updatedErrors = [...(localErrors.odds || [])];
        updatedErrors.splice(index, 1);
        setLocalErrors(prev => ({ ...prev, odds: updatedErrors }));
    };

    const handleOddChange = (index: number, value: string) => {
        const updatedOdds = [...data.odds];
        updatedOdds[index] = value;
        setData('odds', updatedOdds);
        validate('odds', value, index);
    };

    const isValid = data.capital && data.odds.every((odd) => parseFloat(odd) > 1);

    const stakeRefs = useRef<(HTMLDivElement | null)[]>([]);
    const showTooltip = (ref: HTMLDivElement | null, message: string) => {
        if (!ref) return;
        const tooltip = new Tooltip(ref, {
            title: message,
            placement: 'top',
            trigger: 'manual',
        });
        tooltip.show();
        setTimeout(() => {
            tooltip.hide();
            tooltip.dispose();
        }, 1000);
    };
    const copyToClipboard = (amount: number, index: number) => {
        navigator.clipboard.writeText(amount.toString()).then(() => {
            showTooltip(stakeRefs.current[index], 'Copied!');
        });
    };

    const handleShare = async () => {
        if (!shareRef.current) return;
        try {
            const dataUrl = await toPng(shareRef.current);
            const link = document.createElement('a');
            link.download = `lex4sure-mode-${Date.now()}.png`;
            link.href = dataUrl;
            link.click();
        } catch (error) {
            console.error('Error generating image', error);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('dutch-mode.calculate'), { preserveScroll: true });
    };

    return (
        <InnerLayout>
            <Head title="Dutching Mode" />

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
                <h1 className="mb-3 fw-bold display-4 text-center"><span className="brand-highlight">Lex4Sure</span> Odds</h1>
                <h5 className="text-center mb-5">(Dutch Mode)</h5>

                <div className="d-flex justify-content-center">
                    <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box" style={{ maxWidth: '900px', width: '100%' }}>

                        <div className="d-flex justify-content-center">
                            <div style={{ maxWidth: '600px', width: '100%' }}>
                                <div className="mb-4">
                                    <label className="form-label">Capital (₦)</label>
                                    <input
                                        type="number"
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
                        <button type="submit" disabled={!isValid} style={{ display: 'none' }}></button>
                    </form>
                </div>

                {results?.guaranteed === false && results?.reason && (
                    <div className="alert alert-danger mt-4 shadow-sm text-center">
                        {results.reason}
                    </div>
                )}

                {results?.guaranteed === true && results?.reason && (
                    <div className="alert mt-4 shadow-sm alert-success text-center">
                        {results.reason}
                    </div>
                )}

                {results?.guaranteed && (
                    <div className="mt-4 text-center">
                        <h4 className="text-success mb-4">🔥 Result Breakdown 🔥</h4>

                        <div className="text-end mb-3">
                            <button className="btn btn-outline-warning btn-sm fw-semibold" onClick={handleShare}>
                                📤 Share / Save
                            </button>
                        </div>
                        <div ref={shareRef} className="p-4 border rounded shadow-sm result-box">

                            {results.capital && results.stakes?.length > 0 && (
                                <div className="mb-3 text-center small text-white-50">
                                    Capital: ₦{formatCurrency(results.capital)} |
                                    Total Outcomes: {results.stakes.length} |
                                    ROI: {results.roi}
                                </div>
                            )}

                            {/* Stake Boxes */}
                            <div className="d-flex flex-wrap justify-content-center gap-4 mb-4">
                                {results.stakes.map((stake, index) => (
                                    <div
                                        key={index}
                                        ref={(el) => (stakeRefs.current[index] = el)}
                                        className="stat-box text-center"
                                        style={{ width: '220px', cursor: 'pointer' }}
                                        onClick={() => copyToClipboard(stake.stake, index)}
                                        data-bs-toggle="tooltip"
                                        title="Click to copy"
                                    >
                                        <p className="label">Stake on Odd {stake.odd}</p>
                                        <h5 className="value">₦ {formatCurrency(stake.stake)}</h5>
                                    </div>
                                ))}
                            </div>

                            {/* Profit & Payout */}
                            <div className="d-flex justify-content-center gap-4 flex-wrap">
                                <div className="circle-box-stoploss">
                                    <p className="circle-label">Expected Payout</p>
                                    <h5 className="circle-value">₦ {formatCurrency(results.payout)}</h5>
                                </div>
                                <div className="circle-box-stoploss">
                                    <p className="circle-label">Guaranteed Profit</p>
                                    <h5 className="circle-value">₦ {formatCurrency(results.profit)}</h5>
                                </div>
                            </div>
                            <div className="text-center mt-4 small text-white">
                                Powered by <strong>Lex4Sure</strong> • Bet Safe, Bet Smart ⚽
                            </div>

                        </div>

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

                {/* Social Icons */}
                <div className="d-flex gap-3 justify-content-center">
                    <a href="https://twitter.com/" target="_blank" className="text-light fs-4"><i className="bi bi-twitter"></i></a>
                    <a href="https://facebook.com/" target="_blank" className="text-light fs-4"><i className="bi bi-facebook"></i></a>
                    <a href="https://instagram.com/" target="_blank" className="text-light fs-4"><i className="bi bi-instagram"></i></a>
                    <a href="https://wa.me/234XXXXXXXXXX" target="_blank" className="text-light fs-4"><i className="bi bi-whatsapp"></i></a>
                </div>
            </div>
        </InnerLayout>
    );
};

export default DutchMode;
