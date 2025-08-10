import React, { useEffect, useState } from 'react';
import { useForm, Head, usePage, Link, router } from '@inertiajs/react';
import { BetResult } from '@/types';
import InnerLayout from '../../Layouts/InnerLayout';
import '../../../css/betCal.css';
import DualFormFields from '@/Components/DualFormFields';
import ProfitBreakdown from '@/Components/ProfitBreakdown';
import { validateTwoOddsField} from '@/Helpers/formValidators';
import { formatCurrency } from '@/Helpers/currency';
import CountdownTimer from '@/Components/CountdownTimer';
import { toast } from 'react-toastify';
import SocialIcons from '@/Components/SocialIcons';
import TopRightMenus from '@/Components/TopRightMenus';
import ModesButton from '@/Components/ModesButton';


interface BothOddsProfitProps {
    results?: BetResult;
    subscription_expiry?: string;
    expected_win: string[];
}

const BothOddsProfit = ({ results, subscription_expiry, expected_win  }: BothOddsProfitProps) => {
    const [localErrors, setLocalErrors] = React.useState<Partial<typeof data>>({});

    const [showPlaceBetModal, setShowPlaceBetModal] = useState(false);
    const [shareLink, setShareLink] = useState<string | null>(null);
    const [shareExpiry, setShareExpiry] = useState<string | null>(null);

    const { data, setData, post, errors } = useForm({
        capital: '',
        low_odd: '',
        high_odd: '',

        home_team: '',
        away_team: '',
        league_title: '',
        date_time: '',
        bet_stakes: [
            { stake: '', bet_type: '', odd: '', expected_win: '', stoploss: '' }
        ],
    });

    const validate = (field: string, value: string) => {
        validateTwoOddsField(field as 'capital' | 'low_odd' | 'high_odd', value, setLocalErrors);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (data.capital && data.low_odd && data.high_odd) {
            post(route('dual-profit-mode.calculate'), { preserveScroll: true });
        }
    };

    const isValid = data.home_team && data.away_team && data.date_time && data.bet_stakes.length > 0;
    const addBetStake = () => {
        setData('bet_stakes', [...data.bet_stakes, { stake: '', bet_type: '', odd: '', expected_win: '', stoploss: '' }]);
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
        console.log('Submitting bet form data:', data);
        post(route('bets.store'), {
            preserveScroll: true,
            onSuccess: () => setShowPlaceBetModal(false),
        });
    };

    const handleGenerateShare = () => {
        router.post(route('shared-bets.store'), {
            bet_mode: 'dual_profit_mode',
            settings: {
                capital: data.capital,
                low_odd: data.low_odd,
                high_odd: data.high_odd,
                home_team: data.home_team,
                away_team: data.away_team,
                league_title: data.league_title,
                date_time: data.date_time,
                bet_stakes: data.bet_stakes
            }
        }, {
            preserveScroll: true,
            onSuccess: (page: any) => {
                if (page.props.flash?.share_link) {
                    setShareLink(page.props.flash.share_link);
                    setShareExpiry(page.props.flash.expires_at);
                    toast.success('Share link generated!');
                }
            }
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
            <Head title='Dual-Profit Mode' />
            {/* Top Left Countdown */}
            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
               <TopRightMenus />
            </div>

            <div className="container py-5 bet-calculator">
                <h1 className="mb-3 fw-bold display-4 text-center"><span className="brand-highlight">Lex4ure</span> Modes</h1>
                <h5 className="text-center mb-5">(Dual-Profit Mode)</h5>

                {/* This component handles the form fields section*/}
                <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box">

                    <div className="d-flex justify-content-center mb-3">
                        <button
                            type="button"
                            className="btn btn-link p-0 text-info fs-4"
                            data-bs-toggle="modal"
                            data-bs-target="#dualProfitInfoModal"
                            title="What is Dual-Profit Mode?"
                        >
                            <i className="bi bi-info-circle-fill"></i>
                        </button>
                    </div>

                    <DualFormFields
                        data={data}
                        setData={setData}
                        errors={errors}
                        localErrors={localErrors}
                        validate={validate}
                    />
                    <div className="d-flex justify-content-center mt-4">
                        <button type="submit" className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                            Calculate
                        </button>
                    </div>
                </form>


                {typeof results?.guaranteed !== 'undefined' && (
                    <div className={`alert mt-4 shadow-sm ${results.guaranteed ? 'alert-success' : 'alert-danger'}`}>
                        {results.guaranteed
                            ? '🎉 Yaayy!!! This combination guarantees a profit regardless of outcome!'
                            : '❌ Odds too far apart : or use safe-mode strategy instead.'}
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

                <ModesButton />

                <div className="d-flex justify-content-center text-center pb-5 gap-3 mt-3 flex-wrap">
                    <button className="btn btn-outline-success" onClick={() => setShowPlaceBetModal(true)}>🔖 Place Bet</button>

                    <button type="button" className="btn btn-outline-primary" onClick={handleGenerateShare}>
                        📤 Generate Share Link
                    </button>

                    <Link href={route('flexible-dutch-mode.index')} className="btn btn-outline-light">
                        🔥 All Bets
                    </Link>
                </div>

                {/* If share link is generated, show it */}
                {shareLink && (
                    <div className="alert alert-info mt-2 mb-5 text-center">
                        Share this link (expires {new Date(shareExpiry!).toLocaleString()}):
                        <br />
                        <a href={shareLink} target="_blank" rel="noopener noreferrer">{shareLink}</a>
                    </div>
                )}


                {/* Social Media Icons */}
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
                                                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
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

                                            <div className="col-md-4">
                                                <label className="form-label">Odd</label>
                                                <input
                                                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                                                    type="number"
                                                    className="form-control custom-input"
                                                    value={stake.odd}
                                                    onChange={e => updateBetStake(index, 'odd', e.target.value)}
                                                />
                                                {errors[`bet_stakes.${index}.odd`] && (
                                                    <div className="text-danger small mt-1">{errors[`bet_stakes.${index}.odd`]}</div>
                                                )}
                                            </div>

                                            <div className="col-md-4">
                                                <label className="form-label">Expected Win (Optional)</label>
                                                <select
                                                    className="form-control custom-input"
                                                    value={stake.expected_win}
                                                    onChange={e => updateBetStake(index, 'expected_win', e.target.value)}
                                                >
                                                    <option value="">Select expected win</option>
                                                    {expected_win.map((win, idx) => (
                                                        <option key={idx} value={win}>
                                                            {win}
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors[`bet_stakes.${index}.expected_win`] && (
                                                    <div className="text-danger small mt-1">{errors[`bet_stakes.${index}.expected_win`]}</div>
                                                )}
                                            </div>

                                            <div className="col-md-4">
                                                <label className="form-label">Stop-loss (Optional)</label>
                                                <input
                                                    onWheel={(e) => e.target instanceof HTMLElement && e.target.blur()}
                                                    type="number"
                                                    className="form-control custom-input"
                                                    value={stake.stoploss}
                                                    onChange={e => updateBetStake(index, 'stoploss', e.target.value)}
                                                />
                                                {errors[`bet_stakes.${index}.stoploss`] && (
                                                    <div className="text-danger small mt-1">{errors[`bet_stakes.${index}.stoploss`]}</div>
                                                )}
                                            </div>

                                            <div className="col-md-4 d-flex align-items-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger btn-sm ms-auto"
                                                    onClick={() => removeBetStake(index)}
                                                >
                                                    🗑
                                                </button>
                                            </div>
                                        </div>
                                    ))}

                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-brand" disabled={!isValid}>Publish</button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowPlaceBetModal(false)}>Close</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Info Guide Modal */}
            <div
                className="modal fade"
                id="dualProfitInfoModal"
                tabIndex={-1}
                aria-labelledby="dualProfitInfoModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content bg-dark text-white border-secondary">
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold" id="dualProfitInfoModalLabel">Dual-Profit Mode Guide</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p>
                                <strong>Dual-Profit (or Both Odds Profit)</strong> mode is designed for smart bettors who want to <u>guarantee profit</u> no matter which of two outcomes wins - by balancing their stake across both odds in a strategic way.
                            </p>

                            <table className="table table-bordered table-dark table-striped mt-4">
                                <thead>
                                    <tr>
                                        <th>Outcome</th>
                                        <th>Odds Set</th>
                                        <th>Capital</th>
                                        <th>Reason</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="text-success fw-bold">✅ Guaranteed Profit</td>
                                        <td>(2.00, 5.00), (3.00, 10.00)</td>
                                        <td>₦10,000</td>
                                        <td>Dual profit logic valid</td>
                                    </tr>
                                    <tr>
                                        <td className="text-danger fw-bold">❌ No Overlap (Loss Risk)</td>
                                        <td>(1.80, 2.00), (1.50, 1.85)</td>
                                        <td>₦10,000</td>
                                        <td>No guaranteed profit</td>
                                    </tr>
                                    <tr>
                                        <td className="text-danger fw-bold">❌ Extreme Gap</td>
                                        <td>(1.50, 200.00), (2.00, 500.00)</td>
                                        <td>₦10,000</td>
                                        <td>Rejected due to unstable range</td>
                                    </tr>
                                </tbody>
                            </table>

                            <div className="mt-4">
                                <h6 className="fw-bold">✅ Use This Mode When:</h6>
                                <ul>
                                    <li>You’ve found two outcomes with a <strong>decent odds gap</strong> (e.g. 2.00 vs 5.00)</li>
                                    <li>You want <strong>safe, low-risk, guaranteed profit</strong></li>
                                    <li>You have <strong>moderate capital</strong> and want predictable results</li>
                                    <li>You’ve spotted a <strong>bookmaker’s mispricing</strong></li>
                                    <li>You just care about <strong>profit</strong> - not who wins</li>
                                </ul>

                                <h6 className="fw-bold mt-3">🚫 Avoid This Mode When:</h6>
                                <ul>
                                    <li>The odds are <strong>too close</strong> (e.g. 1.70 vs 1.90)</li>
                                    <li>The odds have an <strong>extreme gap</strong> (e.g. 2.00 vs 500.00)</li>
                                    <li>You’re aiming for <strong>high-risk, high-reward</strong> bets</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </InnerLayout>

    );
};

export default BothOddsProfit;
