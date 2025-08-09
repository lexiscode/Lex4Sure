import React, {useState, useEffect} from 'react';
import { useForm, Head, Link, usePage, router } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import CountdownTimer from '@/Components/CountdownTimer';
import StopLossResultBreakdown from '@/Components/StopLossResultBreakdown';
import { formatCurrency } from '@/Helpers/currency';
import { validateTwoOddsField } from '@/Helpers/formValidators';
import { StopLossResult } from '@/types';
import '../../../css/betCal.css';
import { toast } from 'react-toastify';
import SafeModeFields from '@/Components/SafeModeFields';
import SocialIcons from '@/Components/SocialIcons';
import TopRightMenus from '@/Components/TopRightMenus';
import ModesButton from '@/Components/ModesButton';
import { stripNestedErrors } from '@/Helpers/stripNestedErrors';


interface SafeModeProps {
    results?: StopLossResult;
    subscription_expiry?: string;
    expected_win: string[];
}

const SafeMode = ({ results, subscription_expiry, expected_win }: SafeModeProps) => {
    const [localErrors, setLocalErrors] = React.useState<Partial<typeof data>>({});

    const [showPlaceBetModal, setShowPlaceBetModal] = useState(false);
    const [shareLink, setShareLink] = useState<string | null>(null);
    const [shareExpiry, setShareExpiry] = useState<string | null>(null);

    const { data, setData, post, errors } = useForm({
        capital: '',
        low_odd: '',
        high_odd: '',
        expected_to_win: 'low',
        max_stop_loss: '',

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
            post(route('safe-mode.calculate'), { preserveScroll: true });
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
        post(route('bets.store'), {
            preserveScroll: true,
            onSuccess: () => setShowPlaceBetModal(false),
        });
    };

    const handleGenerateShare = () => {
        router.post(route('shared-bets.store'), {
            bet_mode: 'safe_mode',
            settings: {
                capital: data.capital,
                low_odd: data.low_odd,
                high_odd: data.high_odd,
                expected_to_win: data.expected_to_win,
                max_stop_loss: data.max_stop_loss,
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
            <Head title='Safe Mode' />
            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                 <TopRightMenus />
            </div>

            <div className="container py-5 bet-calculator">
                <h1 className="mb-3 fw-bold display-4 text-center">
                    <span className="brand-highlight">Lex4ure</span> Modes
                </h1>
                <h5 className="text-center mb-5">(Safe Mode)</h5>

                <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box">
                    <div className="d-flex justify-content-center mb-3">
                        <button
                            type="button"
                            className="btn btn-link p-0 text-info fs-4"
                            data-bs-toggle="modal"
                            data-bs-target="#saveModeInfoModal"
                            title="What is Safe Mode?"
                        >
                            <i className="bi bi-info-circle-fill"></i>
                        </button>
                    </div>
                    <SafeModeFields
                        data={data}
                        setData={setData}
                        errors={stripNestedErrors(errors)}
                        localErrors={stripNestedErrors(localErrors)}
                        validate={validate}
                    />
                    <div className="d-flex justify-content-center mt-4">
                        <button type="submit" className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                            Calculate
                        </button>
                    </div>
                </form>

                {results?.valid === false && results?.reason && (
                    <div className="alert alert-danger mt-4 shadow-sm">
                        {results.reason}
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

                <ModesButton />

                <div className="d-flex justify-content-center text-center pb-5 gap-3 mt-3 flex-wrap">
                    <button className="btn btn-outline-success" onClick={() => setShowPlaceBetModal(true)}>🔖 Place Bet</button>
                    <Link href={route('flexible-dutch-mode.index')} className="btn btn-outline-light">
                        🔥 All Bets
                    </Link>
                </div>


                <div className="d-flex justify-content-center text-center pb-5 gap-3 mt-3 flex-wrap">
                    <button className="btn btn-outline-success" onClick={() => setShowPlaceBetModal(true)}>🔖 Place Bet</button>

                    <button type="button" className="btn btn-outline-primary" onClick={handleGenerateShare}>
                        📤 Generate Share Link
                    </button>

                    <Link href={route('safe-mode.index')} className="btn btn-outline-light">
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
                id="saveModeInfoModal"
                tabIndex={-1}
                aria-labelledby="saveModeInfoModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content bg-dark text-white border-secondary">
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold" id="saveModeInfoModalLabel">Safe Mode Guide</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p>
                                Safe Mode is designed to <b>protect your capital</b> when betting on two outcomes - especially when one outcome feels more likely, but the other has a significantly higher odd. It allows you to <b>minimize your loss</b> if the unexpected happens.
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
                                        <td>(1.50, 40.00), (2.00, 50.00)</td>
                                        <td>₦10,000</td>
                                        <td>Gap OK, stakes valid.</td>
                                    </tr>
                                    <tr>
                                        <td className="text-danger fw-bold">❌ Odds Gap Too Tight</td>
                                        <td>(1.50, 30.00), (2.00, 34.00)</td>
                                        <td>₦10,000</td>
                                        <td>Gap &lt; 35</td>
                                    </tr>
                                </tbody>
                            </table>

                            <div className="mt-4">
                                <h6 className="fw-bold">✅ Use This Mode When:</h6>
                                <ul>
                                    <li>You’re highly confident in one outcome, but the other pays big.</li>
                                    <li>You are betting with a fixed capital and want to control risk.</li>
                                    <li>You want to exploit large odd gaps.</li>
                                    <li>You prefer lower risk betting system.</li>
                                    <li>You tired of unexpected losses.</li>
                                </ul>

                                <h6 className="fw-bold mt-3">🚫 Avoid This Mode When:</h6>
                                <ul>
                                    <li>The odds gap is too small (less than 35). It becomes mathematically unprofitable.</li>
                                    <li>You are trying to chase high risk single bets. This is a <b>safety-first strategy</b>, not a bettors shortcut.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </InnerLayout>
    );
};

export default SafeMode;
