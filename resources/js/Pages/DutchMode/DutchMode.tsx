import React, { useRef, useState, useEffect } from 'react';
import { useForm, Head, usePage } from '@inertiajs/react';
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
import SocialIcons from '@/Components/SocialIcons';
import TopRightMenus from '@/Components/TopRightMenus';
import ModesButton from '@/Components/ModesButton';
import { toast } from 'react-toastify';


interface DutchModeProps {
    results?: DutchModeResults;
    subscription_expiry?: string;
}

const DutchMode = ({ results, subscription_expiry }: DutchModeProps) => {
    const shareRef = useRef<HTMLDivElement>(null);
    const [showPlaceBetModal, setShowPlaceBetModal] = useState(false);

    const { data, setData, post, errors } = useForm({
        capital: '',
        odds: [''],

        home_team: '',
        away_team: '',
        league_title: '',
        date_time: '',
        bet_stakes: [
            { stake: '', bet_type: '', odd: '' }
        ],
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

    const issValid = data.home_team && data.away_team && data.date_time && data.bet_stakes.length > 0;
    const addBetStake = () => {
        setData('bet_stakes', [...data.bet_stakes, { stake: '', bet_type: '', odd: '' }]);
    };
    const removeBetStake = (index: number) => {
        const updated = [...data.bet_stakes];
        updated.splice(index, 1);
        setData('bet_stakes', updated);
    };
    const updateBetStake = (index: number, field: string, value: string) => {
        const updated = [...data.bet_stakes];
        updated[index][field] = value;
        setData('bet_stakes', updated);
    };

    const handlePlaceBet = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('bets.store'), {
            preserveScroll: true,
            onSuccess: () => setShowPlaceBetModal(false),
        });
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
            <Head title="Dutching Mode" />

            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                <TopRightMenus />
            </div>

            <div className="container py-5 bet-calculator">
                <h1 className="mb-3 fw-bold display-4 text-center"><span className="brand-highlight">Lex4ure</span> Odds</h1>
                <h5 className="text-center mb-5">(Strict Dutch Mode)</h5>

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
                        <div className="d-flex justify-content-center mt-4">
                            <button type="submit" disabled={!isValid} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                                Calculate
                            </button>
                        </div>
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

                <ModesButton />

                <div className="d-flex justify-content-center text-center pb-5 gap-3 mt-3 flex-wrap">
                    <button className="btn btn-outline-success" onClick={() => setShowPlaceBetModal(true)}>🔖 Place Bet</button>
                    <Link href={route('flexible-dutch-mode.index')} className="btn btn-outline-light">
                        🔥 All Bets
                    </Link>
                </div>

                {/* Social Icons */}
                <div className="d-flex gap-3 justify-content-center">
                    <SocialIcons />
                </div>
            </div>

            {/* Place Bet Modal */}
            {showPlaceBetModal && (
                <div className="modal d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.7)' }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content bg-dark text-light p-4">
                            <div className="modal-header">
                                <h5 className="modal-title text-warning">🔖 Publish Bet</h5>
                                <button className="btn-close btn-close-white" onClick={() => setShowPlaceBetModal(false)}></button>
                            </div>
                            <form onSubmit={handlePlaceBet}>
                                <div className="modal-body row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Home Team</label>
                                        <input type="text" placeholder="Chelsea" className="form-control custom-input" value={data.home_team} onChange={e => setData('home_team', e.target.value)} />
                                        {errors.home_team && <div className="text-danger small mt-1">{errors.home_team}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Away Team</label>
                                        <input type="text" className="form-control custom-input" placeholder="Man. Utd" value={data.away_team} onChange={e => setData('away_team', e.target.value)} />
                                        {errors.away_team && <div className="text-danger small mt-1">{errors.away_team}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">League Type</label>
                                        <input type="text" className="form-control custom-input" placeholder="English Premier League" value={data.league_title} onChange={e => setData('league_title', e.target.value)} />
                                        {errors.league_title && <div className="text-danger small mt-1">{errors.league_title}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Date & Time</label>
                                        <input type="datetime-local" className="form-control custom-input" value={data.date_time} onChange={e => setData('date_time', e.target.value)} />
                                        {errors.date_time && <div className="text-danger small mt-1">{errors.date_time}</div>}
                                    </div>

                                    <hr className="text-light" />
                                    <h6 className="text-brand-yellow d-flex justify-content-between align-items-center">
                                        Bet Stakes
                                        <button type="button" className="btn btn-sm btn-success" onClick={addBetStake}>
                                            ➕ Add Stake
                                        </button>
                                    </h6>

                                    {data.bet_stakes.map((stake, index) => (
                                        <div className="row g-3 mb-3" key={index}>
                                            <div className="col-md-4">
                                                <label className="form-label">Stake (₦)</label>
                                                <input
                                                    type="number"
                                                    className="form-control custom-input"
                                                    value={stake.stake}
                                                    onChange={e => updateBetStake(index, 'stake', e.target.value)}
                                                />
                                                {errors[`bet_stakes.${index}.stake`] && (
                                                    <div className="text-danger small mt-1">{errors[`bet_stakes.${index}.stake`]}</div>
                                                )}
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label">Bet Type</label>
                                                <input
                                                    type="text"
                                                    className="form-control custom-input"
                                                    placeholder="Home Win"
                                                    value={stake.bet_type}
                                                    onChange={e => updateBetStake(index, 'bet_type', e.target.value)}
                                                />
                                                {errors[`bet_stakes.${index}.bet_type`] && (
                                                    <div className="text-danger small mt-1">{errors[`bet_stakes.${index}.bet_type`]}</div>
                                                )}
                                            </div>
                                            <div className="col-md-3">
                                                <label className="form-label">Odd</label>
                                                <input
                                                    type="number"
                                                    className="form-control custom-input"
                                                    value={stake.odd}
                                                    onChange={e => updateBetStake(index, 'odd', e.target.value)}
                                                />
                                                {errors[`bet_stakes.${index}.odd`] && (
                                                    <div className="text-danger small mt-1">{errors[`bet_stakes.${index}.odd`]}</div>
                                                )}
                                            </div>
                                            <div className="col-md-1 d-flex align-items-end">
                                                <button type="button" className="btn btn-danger btn-sm" onClick={() => removeBetStake(index)}>🗑</button>
                                            </div>
                                        </div>
                                    ))}

                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-brand" disabled={!issValid}>Publish</button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowPlaceBetModal(false)}>Close</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </InnerLayout>
    );
};

export default DutchMode;
