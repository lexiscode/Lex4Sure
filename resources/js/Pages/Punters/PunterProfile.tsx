import React, { useState, useEffect } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { Punter } from '@/types';
import '../../../css/betCal.css';
import InnerLayout from '@/Layouts/InnerLayout';
import { toast } from 'react-toastify';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { formatCurrency } from '@/Helpers/currency';
import SocialIcons from '@/Components/SocialIcons';
import PunterTopMenus from '@/Components/PunterTopMenus';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


interface ChartPoint {
  date: string;
  value: number;
}

interface PunterProfileProps {
    punter?: Punter;
    subscription?: {
        plan: string;
    } | null;
    auth: {
        user: {
            id: number;
        };
    };
    subscription_status: boolean;
    subscription_expiry?: string;
    total_subscribers: number;

    total_weekly_gross_profit: number;
    total_weekly_profit: number;
    total_weekly_revenue: number;
    total_monthly_gross_profit: number;
    total_monthly_profit: number;
    total_monthly_revenue: number;
    total_bets: number;
    win_rate_history: ChartPoint[];
    subscription_trends: ChartPoint[];
}

const PunterProfile = ({ punter, subscription, auth, subscription_status, subscription_expiry, total_subscribers, total_weekly_gross_profit, total_weekly_profit, total_weekly_revenue, total_bets, total_monthly_gross_profit, total_monthly_profit, total_monthly_revenue, win_rate_history, subscription_trends }: PunterProfileProps) => {
    const [showSubscribeModal, setShowSubscribeModal] = useState(false);

    const plans = [
        { name: 'Daily', key: 'daily', price: 200 },
        { name: 'Weekly', key: 'weekly', price: 1000 },
        { name: 'Monthly', key: 'monthly', price: 3500 },
    ];

    const handleSubscribe = (plan: string, e: React.FormEvent) => {
        e.preventDefault();

        router.post(route('subscribe-to-punter'), {
            plan,
            punter_id: punter?.id,
        }, {
            preserveScroll: true,
            onSuccess: () => setShowSubscribeModal(false),
        });
    };

    const getAvatarUrl = (avatarPath?: string | null) => {
        return avatarPath ? `/storage/${avatarPath}` : '/images/default-avatar.png';
    };

    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
    };

    // rechart
    const ChartSection = ({ data, title, color }) => (
        <div className="col-md-6">
            <div className="bg-dark rounded-4 p-4">
            <h5 className="text-center mb-3">{title}</h5>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data}>
                <CartesianGrid stroke="#444" />
                <XAxis dataKey="date" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
            </div>
        </div>
    );

    return (
        <InnerLayout>
            <Head title={`${punter?.username}'s Profile`} />

            <div className="position-absolute top-0 start-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                {/* Go Back Button */}
                <a
                    href={route('punters.index')}
                    rel="noopener noreferrer"
                    className="btn btn-outline-warning d-flex align-items-center gap-2 px-3 py-2"
                    title="Back"
                >
                    🔙
                    <span className="d-none d-md-inline">Return Back</span>
                </a>
            </div>

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
               <PunterTopMenus />
            </div>

            <div className="container py-5">

                <div className="text-center mb-5">
                    <h1 className="display-5 fw-bold text-white">
                        <span className="brand-highlight">Lex4ure</span> Marketplace
                    </h1>
                    <p className="text-white fs-5 mt-3">Explore Top-Ranked Punters & Strategic Bet Experts</p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-md-10 col-lg-8">
                        <div className="card shadow-lg border-0 bg-dark text-white rounded-4">
                            <div className="card-body p-5">
                                <div className="row align-items-center">
                                    <div className="col-md-4 text-center mb-4 mb-md-0">
                                        <img
                                            src={getAvatarUrl(punter?.avatar_url)}
                                            alt={punter?.username}
                                            className="rounded-circle border border-4 border-brand-yellow"
                                            style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className="col-md-8 text-md-start text-center">
                                        <h2 className="fw-bold mb-1">{punter?.first_name} {punter?.last_name}</h2>
                                        <p className="text-brand-yellow mb-1">@{punter?.username}</p>
                                        <p className="text-secondary fst-italic">{punter?.bio || 'No bio provided yet.'}</p>
                                        <p className="small text-secondary mt-2">Joined {punter?.created_at}</p>

                                        <div className="d-flex gap-4 mt-3 flex-wrap">
                                            <span className="badge bg-brand-yellow px-3 py-2 rounded-pill">
                                                🧑‍🤝‍🧑 Subscribers: {punter?.subscriber_count}
                                            </span>
                                            <span className="badge bg-brand-pink px-3 py-2 rounded-pill">
                                                🎯 Win Rate: {punter?.avg_win_rate}%
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <hr className="border-secondary my-4" />

                                <div className="mt-4">
                                    <h5 className="text-brand-pink mb-4">🎟️ Recent Bets</h5>

                                    {punter?.bets?.length ? (
                                        <Slider {...sliderSettings}>
                                            {punter.bets.map((bet: any) => (
                                                <div key={bet.id} className="card bg-secondary text-white p-4 rounded shadow-sm">
                                                    <h6 className="mb-1 fw-bold text-brand-yellow">
                                                        {bet.home_team} vs {bet.away_team}
                                                    </h6>
                                                    <p className="mb-2 small text-muted">{bet.league_title} • {bet.date_time}</p>
                                                    <p className={`badge ${bet.result === 'win' ? 'bg-success' : 'bg-danger'} mb-3 w-fit`}>
                                                        Result: {bet.result}
                                                    </p>

                                                    <div className="mb-2">
                                                        <strong>Total Capital:</strong> ₦{formatCurrency(bet.total_stake)}
                                                    </div>

                                                    {bet.result === 'win' && bet.gross_profit !== null && (
                                                        <div className="mb-2">
                                                            <strong>Gross Profit:</strong> ₦{formatCurrency(bet.gross_profit)}
                                                        </div>
                                                    )}

                                                    <div>
                                                        <h6 className="text-brand-dark">Stakes:</h6>
                                                        <ul className={`list-unstyled ${!subscription_status ? 'blurred-stakes' : ''}`}>
                                                            {bet.bet_stakes.map((stake: any) => (
                                                            <li key={stake.id} className="border-bottom py-2">
                                                                <div className="d-flex justify-content-between">
                                                                <span>{stake.bet_type}</span>
                                                                <span>₦{formatCurrency(stake.stake)} @ {stake.odd}</span>
                                                                </div>
                                                            </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                </div>
                                            ))}
                                        </Slider>
                                    ) : (
                                        <p className="text-white text-center">No bets available yet.</p>
                                    )}

                                </div>

                                {subscription_status ? (
                                    <div className="alert alert-success mt-5 text-center">
                                        Already subscribed to this punter — <strong>you have until {subscription_expiry} before it expires.</strong>
                                    </div>
                                ) : (
                                    <div className="text-center mt-5">
                                        <button
                                            className="btn btn-brand px-4 py-2"
                                            onClick={() => setShowSubscribeModal(true)}
                                        >
                                            Follow / Subscribe
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Analytics Overview */}
                <section className="container mb-5 py-5">
                    <h2 className="text-center gradient-header mb-4">📊 Analytics Overview</h2>
                    <div className="row g-4">
                        <div className="col-md-3">
                        <div className="analytics-card bg-ash rounded-4 p-4 text-center">
                            <h5 className="text-white">Current Subscribers</h5>
                            <div className="fs-3 fw-bold text-warning">{total_subscribers}</div>
                        </div>
                        </div>
                        <div className="col-md-3">
                        <div className="analytics-card bg-dark rounded-4 p-4 text-center">
                            <h5 className="text-white">This Week's Revenue</h5>
                            <div className="fs-3 fw-bold text-info">₦{total_weekly_revenue.toLocaleString()}</div>
                        </div>
                        </div>
                        <div className="col-md-3">
                        <div className="analytics-card bg-dark rounded-4 p-4 text-center">
                            <h5 className="text-white">This Week's Profit</h5>
                            <div className="fs-3 fw-bold text-success">₦{total_weekly_profit.toLocaleString()}</div>
                        </div>
                        </div>
                        <div className="col-md-3">
                        <div className="analytics-card bg-dark rounded-4 p-4 text-center">
                            <h5 className="text-white">This Week's Gross Profit</h5>
                            <div className="fs-3 fw-bold text-success">₦{total_weekly_gross_profit.toLocaleString()}</div>
                        </div>
                        </div>
                    </div>
                    <div className="row g-4 py-2">
                        <div className="col-md-3">
                        <div className="analytics-card bg-ash rounded-4 p-4 text-center">
                            <h5 className="text-white">Total Bets</h5>
                            <div className="fs-3 fw-bold text-warning">{total_bets}</div>
                        </div>
                        </div>
                        <div className="col-md-3">
                        <div className="analytics-card bg-dark rounded-4 p-4 text-center">
                            <h5 className="text-white">This Month's Revenue</h5>
                            <div className="fs-3 fw-bold text-info">₦{total_monthly_revenue.toLocaleString()}</div>
                        </div>
                        </div>
                        <div className="col-md-3">
                        <div className="analytics-card bg-dark rounded-4 p-4 text-center">
                            <h5 className="text-white">This Month's Profit</h5>
                            <div className="fs-3 fw-bold text-success">₦{total_monthly_profit.toLocaleString()}</div>
                        </div>
                        </div>
                        <div className="col-md-3">
                        <div className="analytics-card bg-dark rounded-4 p-4 text-center">
                            <h5 className="text-white">This Month's Gross Profit</h5>
                            <div className="fs-3 fw-bold text-success">₦{total_monthly_gross_profit.toLocaleString()}</div>
                        </div>
                        </div>
                    </div>
                </section>

                {/* Win Rate & Subscription Historical Charts */}
                <section className="container mb-5">
                    <h2 className="text-center gradient-header mb-4">📉 Historical Trends</h2>
                    <div className="row g-4">
                        <ChartSection title="Win Rates Over 30 Days" data={win_rate_history} color="#28a745" />
                        <ChartSection title="Subscription Trend Over 30 Days" data={subscription_trends} color="#ffc107" />
                    </div>
                </section>

            </div>

            {/* Social Media Icons */}
            <div className="d-flex gap-3 mb-3 justify-content-center">
                <SocialIcons />
            </div>

            {/* Subscription Modal */}
            {showSubscribeModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content bg-dark text-white border border-brand-pink">
                            <div className="modal-header border-0">
                                <h5 className="modal-title text-brand-yellow">Choose Subscription Plan</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowSubscribeModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p className="text-center text-danger small">Subscribe to unlock {punter?.username}'s premium content.</p>
                                {plans.map(plan => (
                                    <div key={plan.key} className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                                        <div>
                                            <strong>{plan.name} Plan</strong>
                                            <div>₦{plan.price.toLocaleString()}</div>
                                        </div>
                                        <button className="btn btn-brand" onClick={(e) => handleSubscribe(plan.key, e)}>
                                            Subscribe
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </InnerLayout>
    );
};

export default PunterProfile;
