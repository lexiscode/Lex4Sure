import React, { useEffect, useState } from 'react';
import { Head } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import { Link } from '@inertiajs/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CountdownTimer from '@/Components/CountdownTimer';
import { User } from 'lucide-react';
import { calculateCashoutDecision } from '@/Helpers/cashout';
import CashoutFormFields from '@/Components/CashoutFormFields';


interface CashoutDecisionProps {
    subscription_expiry?: string;
}

const CashoutDecision = ({ subscription_expiry }: CashoutDecisionProps) => {
    const [data, setData] = useState({
        initial_stake: '',
        initial_odds: '',
        current_odds: '',
        cashout_offer: '',
        match_progress: 0,
        confidence_level: 50,
        your_team_score: '',
        opponent_score: '',
    });

    const [results, setResults] = useState<any>(null);
    const [validationError, setValidationError] = useState<string | null>(null);

    useEffect(() => {
        const result = calculateCashoutDecision(data);

        if (!result) {
            setResults(null);
            setValidationError(null);
            return;
        }

        if (result.error) {
            setResults(null);
            setValidationError(result.error);
            return;
        }

        setValidationError(null);
        setResults(result);
    }, [data]);

    const chartData = [
        { minute: 0, odds: parseFloat(data.initial_odds) || 0 },
        { minute: parseFloat(data.match_progress.toString()) || 0, odds: parseFloat(data.current_odds) || 0 },
    ];

    const handleInputChange = (field: string, value: string | number) => {
        setData(prev => ({ ...prev, [field]: value }));
    };

    const getRecommendationClass = (type: string) => {
        switch (type) {
            case 'HOLD':
                return 'text-success';
            case 'CASHOUT':
                return 'text-danger';
            case 'NEUTRAL':
                return 'text-warning';
            default:
                return 'text-light';
        }
    };

    return (
        <InnerLayout>
            <Head title="Cashout Decision Helper" />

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

            <div className="container py-5">
                <h2 className="text-center mb-4 text-white">💰Cashout Decision Helper</h2>
                <p className="text-center text-light mb-5">Evaluate if you should cash out or hold your bet based on odds movement, scoreline and match progress.</p>

                <CashoutFormFields
                    data={data}
                    handleInputChange={handleInputChange}
                    validationError={validationError}
                />

                {results && (
                    <div className="mt-5 p-4 border rounded bg-dark text-light">
                        <h4 className="text-center text-uppercase fw-bold mb-3">
                            🧠 Recommendation: <span className={getRecommendationClass(results.recommendation)}>{results.recommendation}</span>
                        </h4>
                        <p className="text-center mb-4">{results.explanation}</p>

                        <div className="row text-center mb-4">
                            <div className="col-md-4">
                                <h6>Projected Return</h6>
                                <p className="text-brand">₦{Number(results.projected_return).toLocaleString()}</p>
                            </div>
                            <div className="col-md-4">
                                <h6>Cashout Offer</h6>
                                <p className="text-brand">₦{Number(results.cashout_offer).toLocaleString()}</p>
                            </div>
                            <div className="col-md-4">
                                <h6>Cashout % of Return</h6>
                                <p className="text-brand">{results.cashout_percentage}%</p>
                            </div>
                        </div>

                        <div className="text-center mb-4">
                            <h6>Our Confidence Meter</h6>
                            <div className="progress" style={{ height: '24px' }}>
                                <div
                                    className={`progress-bar ${results.risk_score > 0.7 ? 'bg-success' : results.risk_score > 0.4 ? 'bg-warning' : 'bg-danger'}`}
                                    style={{ width: `${parseFloat(results.risk_score) * 100}%` }}
                                >
                                    {Math.round(parseFloat(results.risk_score) * 100)}%
                                </div>
                            </div>
                        </div>

                        <h6 className="text-center">Odds Shift Over Time</h6>
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                                <XAxis dataKey="minute" stroke="#ccc" />
                                <YAxis stroke="#ccc" domain={['auto', 'auto']} />
                                <Tooltip formatter={(val: number) => val.toFixed(2)} labelFormatter={(label) => `Minute: ${label}`} />
                                <Line type="monotone" dataKey="odds" stroke="#FAEB92" strokeWidth={3} dot={{ r: 5 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Social Icons */}
                <div className="d-flex gap-3 justify-content-center mt-5">
                    <a href="https://twitter.com/" target="_blank" className="text-light fs-4"><i className="bi bi-twitter"></i></a>
                    <a href="https://facebook.com/" target="_blank" className="text-light fs-4"><i className="bi bi-facebook"></i></a>
                    <a href="https://instagram.com/" target="_blank" className="text-light fs-4"><i className="bi bi-instagram"></i></a>
                    <a href="https://wa.me/234XXXXXXXXXX" target="_blank" className="text-light fs-4"><i className="bi bi-whatsapp"></i></a>
                </div>
            </div>
        </InnerLayout>
    );
};

export default CashoutDecision;
