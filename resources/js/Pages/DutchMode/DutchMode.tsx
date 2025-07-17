import React, { useRef, useState } from 'react';
import { useForm, Head } from '@inertiajs/react';
import { User } from 'lucide-react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import CountdownTimer from '@/Components/CountdownTimer';
import { Link } from '@inertiajs/react';
import { Tooltip } from 'bootstrap';
import { toPng } from 'html-to-image';
import { validateDutchField } from '@/Helpers/formValidators';
import DutchModeFields from '@/Components/DutchModeFields';
import DutchResultBreakdown from '@/Components/DutchResultBreakdown';
import { DutchModeResults } from '@/types';


interface DutchModeProps {
    results?: DutchModeResults;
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
                <h5 className="text-center mb-5">(Dutch Mode)</h5>

                <div className="d-flex justify-content-center">
                    <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box" style={{ maxWidth: '900px', width: '100%' }}>
                        <DutchModeFields
                            data={data}
                            setData={setData}
                            errors={errors}
                            localErrors={localErrors}
                            validate={validate}
                            handleAddOdd={handleAddOdd}
                            handleRemoveOdd={handleRemoveOdd}
                            handleOddChange={handleOddChange}
                        />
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

                        <DutchResultBreakdown
                            results={results}
                            shareRef={shareRef}
                            stakeRefs={stakeRefs}
                            handleShare={handleShare}
                            copyToClipboard={copyToClipboard}
                        />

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
