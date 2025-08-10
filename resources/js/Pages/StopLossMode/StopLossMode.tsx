import React, {useEffect, useState} from 'react';
import { useForm, Head, usePage } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import CountdownTimer from '@/Components/CountdownTimer';
import StopLossResultBreakdown from '@/Components/StopLossResultBreakdown';
import { formatCurrency } from '@/Helpers/currency';
import { validateTwoOddsField } from '@/Helpers/formValidators';
import { Link } from '@inertiajs/react';
import { StopLossResult } from '@/types';
import '../../../css/betCal.css';
import StopLossModeFields from '@/Components/StopLossModeFields';
import SocialIcons from '@/Components/SocialIcons';
import TopRightMenus from '@/Components/TopRightMenus';
import ModesButton from '@/Components/ModesButton';
import { toast } from 'react-toastify';
import { stripNestedErrors } from '@/Helpers/stripNestedErrors';


interface StopLossModeProps {
    results?: StopLossResult;
    subscription_expiry?: string;
    expected_win: string[];
}

const StopLossMode = ({ results, subscription_expiry, expected_win }: StopLossModeProps) => {
    const [localErrors, setLocalErrors] = React.useState<Partial<typeof data>>({});
    const [showPlaceBetModal, setShowPlaceBetModal] = useState(false);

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
            post(route('stop-loss-mode.calculate'), { preserveScroll: true });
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

    // toast message
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    return (
        <InnerLayout>
            <Head title='Stop-Loss Mode' />
            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                <TopRightMenus />
            </div>

            <div className="container py-5 bet-calculator">
                <h1 className="mb-3 fw-bold display-4 text-center">
                    <span className="brand-highlight">Lex4ure</span> Modes
                </h1>
                <h5 className="text-center mb-5">(Stop-Loss Mode)</h5>

                <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box">
                    <div className="d-flex justify-content-center mb-3">
                        <button
                            type="button"
                            className="btn btn-link p-0 text-info fs-4"
                            data-bs-toggle="modal"
                            data-bs-target="#stoplossModeInfoModal"
                            title="What is Stoploss Mode?"
                        >
                            <i className="bi bi-info-circle-fill"></i>
                        </button>
                    </div>
                    <StopLossModeFields
                        data={data}
                        setData={setData}
                        errors={stripNestedErrors(errors)}
                        localErrors={stripNestedErrors(localErrors)}
                        validate={validate}
                        results={results}
                    />
                    <div className="d-flex justify-content-center mt-4">
                        <button type="submit" className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                            Calculate
                        </button>
                    </div>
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

                <ModesButton />

                <div className="d-flex justify-content-center text-center pb-5 gap-3 mt-3 flex-wrap">
                    <button className="btn btn-outline-success" onClick={() => setShowPlaceBetModal(true)}>🔖 Place Bet</button>
                    <Link href={route('flexible-dutch-mode.index')} className="btn btn-outline-light">
                        🔥 All Bets
                    </Link>
                </div>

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
                id="stoplossModeInfoModal"
                tabIndex={-1}
                aria-labelledby="stoplossModeInfoModal"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content bg-dark text-white border-secondary">
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold" id="stoplossModeInfoModal">Safe Mode Guide</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p>
                                Stop-Loss Mode is designed for users who want to bet <b>confidently on one outcome</b>, while still protecting themselves from a <b>massive loss</b> if the unexpected happens.
                                It gives you a smart stake split that <b>maximizes profit</b> on your expected pick while <b>capping your potential loss</b> to a custom stop-loss limit.
                            </p>

                            <table className="table table-bordered table-dark table-striped mt-4">
                                <thead>
                                    <tr>
                                        <th>Outcome</th>
                                        <th>Odds Set</th>
                                        <th>Expected Win</th>
                                        <th>Stop-loss</th>
                                        <th>Reason</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="text-success fw-bold">✅ Guaranteed Profit</td>
                                        <td>(2.00, 40.00), (3.00, 15.00)</td>
                                        <td>low / high</td>
                                        <td>range given</td>
                                        <td>Profit &gt; Stoploss</td>
                                    </tr>
                                    <tr>
                                        <td className="text-danger fw-bold">❌ Unfavorable Combo</td>
                                        <td>(1.50, 6.00), (2.00, 7.00)</td>
                                        <td>low</td>
                                        <td>no range given</td>
                                        <td>Profit &lt; Stoploss</td>
                                    </tr>
                                    <tr>
                                        <td className="text-success fw-bold">✅ Valid Combo</td>
                                        <td>(1.50, 6.00), (2.00, 7.00)</td>
                                        <td>high</td>
                                        <td>range given</td>
                                        <td>Profit &gt; Stoploss</td>
                                    </tr>
                                    <tr>
                                        <td className="text-success fw-bold">❌ No Profit on Expected</td>
                                        <td>(1.40, 2.00), (1.80, 2.20)</td>
                                        <td>low / high</td>
                                        <td>no range given</td>
                                        <td>Profit &lt;= 0 or Stake split becomes -ve</td>
                                    </tr>
                                </tbody>
                            </table>

                            <div className="mt-4">
                                <h6 className="fw-bold">✅ Use This Mode When:</h6>
                                <ul>
                                    <li>You strongly believe one outcome will win.</li>
                                    <li>You want to control the worst-case scenario.</li>
                                    <li>You want to maximize expected profit while covering your risk.</li>
                                    <li>You're betting on a favorite but not fully ignoring the underdogs.</li>
                                    <li>You're emotionally or financially risk-aware.</li>
                                </ul>

                                <h6 className="fw-bold mt-3">🚫 Avoid This Mode When:</h6>
                                <ul>
                                    <li>You <b>don't care</b> about your capital or minimizing loss.</li>
                                    <li>The odds are <b>too close</b> and don't give enough return.</li>
                                    <li>You set a stoploss that's too high than the given range, it will invalidate the logic.</li>
                                    <li>You're not betting based on analysis and just betting wildly.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </InnerLayout>
    );
};

export default StopLossMode;
