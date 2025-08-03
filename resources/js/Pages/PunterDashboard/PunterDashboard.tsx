import React, { useState, useRef, useEffect } from 'react';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import { LogOut } from 'lucide-react';
import { Tooltip as AliasTooltip } from 'bootstrap';
import CountdownTimer from '@/Components/CountdownTimer';
import { toast } from 'react-toastify';
import SocialIcons from '@/Components/SocialIcons';
import { Bet } from '@/types';
import { formatCurrency } from '@/Helpers/currency';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartPoint {
  date: string;
  value: number;
}

interface PunterDashboardProps {
  user: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    account_holder?: string;
    account_number?: string;
    bank_name?: string;
  };
  balance: number;
  referral_code: string;
  referral_count: number;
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
  bets: Bet[];
  win_rate_history: ChartPoint[];
  subscription_trends: ChartPoint[];
}

const PunterDashboard = ({ user, bets, balance, referral_code, referral_count, subscription_status, subscription_expiry, total_subscribers, total_weekly_gross_profit, total_weekly_profit, total_weekly_revenue, total_bets, total_monthly_gross_profit, total_monthly_profit, total_monthly_revenue, win_rate_history, subscription_trends }: PunterDashboardProps) => {
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showTopupModal, setShowTopupModal] = useState(false);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [topupAmount, setTopupAmount] = useState('');

    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);

    const [showSubscribeModal, setShowSubscribeModal] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        username: user.username,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        old_password: '',
        password: '',
        account_holder: user.account_holder || '',
        account_number: user.account_number || '',
        bank_name: user.bank_name || '',
        amount: '',
    });

    const [withdrawAmount, setWithdrawAmount] = useState('');

    const handleProfileUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('punter-profile.update'), {
            preserveScroll: true,
            onSuccess: () => setShowProfileModal(false),
        });
    };

    const handlePaystackSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (parseInt(topupAmount) < 100) {
            alert("Minimum top-up amount is ₦100.");
            return;
        }

        const handler = (window as any).PaystackPop.setup({
            key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
            email: data.email,
            amount: parseInt(topupAmount) * 100, // Convert to kobo
            onClose: function () {
                alert("Payment window closed.");
            },
            callback: function (response: any) {
                window.location.href = `/punter/callback?reference=${response.reference}`;
            },
        });

        handler.openIframe();
    };

    const handleWithdraw = (e: React.FormEvent) => {
        e.preventDefault();
        setData('amount', withdrawAmount);
        post(route('withdraw.request'), { preserveScroll: true });
    };

    const plans = [
        { name: 'Daily', key: 'daily', price: 100 },
        { name: 'Weekly', key: 'weekly', price: 500 },
        { name: 'Monthly', key: 'monthly', price: 2000 },
    ];
    const handleSubscribe = (plan: string, e: React.FormEvent) => {
        e.preventDefault();
        router.post(route('bet-mode-subscribe'), { plan }, {
            preserveScroll: true,
            onSuccess: () => setShowSubscribeModal(false),
        });
    };

    const linkRef = useRef<HTMLDivElement>(null);
    const referralLink = `https://lex4ure.com/?ref=${referral_code}`;
    const showTooltip = (ref: React.RefObject<HTMLDivElement>, message: string) => {
        if (!ref.current) return;
        const tooltip = new AliasTooltip(ref.current, {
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
    const copyReferralLink = () => {
        navigator.clipboard.writeText(referralLink).then(() => {
        showTooltip(linkRef, 'Copied!');
        });
    };

    // toast message
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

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
            <Head title="Dashboard" />

            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="container py-5 text-center text-light">
                <h1 className="gradient-header fw-bold mb-4">Welcome, {user.username.split(' ')[0]}!👋</h1>

                <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                    {/* Bet Mode Button */}
                    {subscription_status ? (
                        <Link href={route('both-odds-profit.index')} className="btn btn-outline-info d-flex align-items-center gap-2 px-3 py-2">
                            🎯 Enter Bet Modes
                        </Link>
                    ) : (
                        <button className="btn btn-outline-info d-flex align-items-center gap-2 px-3 py-2" onClick={() => setShowSubscribeModal(true)}>
                            🎯 Enter Bet Modes
                        </button>
                    )}

                    {/* Logout Button */}
                    <button
                        onClick={() => post(route('logout'))}
                        className="btn btn-logout-icon d-flex align-items-center gap-2"
                        title="Logout"
                    >
                        <LogOut size={20} strokeWidth={2.5} />
                        <span className="d-none d-md-inline">Logout</span>
                    </button>
                </div>

                <div className="d-flex justify-content-center py-4 gap-3 mb-4 flex-wrap">
                    <button className="btn btn-outline-success" onClick={() => setShowTopupModal(true)}>💳 Top Up Now</button>
                    <button className="btn btn-outline-light" onClick={() => setShowProfileModal(true)}>👤 Profile</button>
                    <button className="btn btn-outline-warning"  onClick={() => setShowWithdrawModal(true)}>💵 Withdraw</button>
                </div>

                <div className="stat-box mb-5 mx-auto" style={{ maxWidth: '300px' }}>
                    <div className="label">Account Balance</div>
                    <div className="value brand-highlight">₦ {Number(balance).toLocaleString()}</div>
                </div>

                <div className="mb-5">
                    <label className="form-label">Your Referral Link 👇</label>
                    <p className="text-center">Count: {referral_count.toLocaleString()}</p>
                    <div
                        ref={linkRef}
                        className="bg-dark p-3 rounded-5 border border-purple text-break"
                        style={{ cursor: 'pointer' }}
                        onClick={copyReferralLink}
                        data-bs-toggle="tooltip"
                        title="Click to copy"
                    >
                        <code className="text-warning">{referralLink}</code>
                    </div>
                </div>

                {/* Analytics Overview */}
                <section className="container mb-5">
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

                {/* Your Bets This Week */}
                <section className="container mb-5">
                    <h2 className="text-center gradient-header mb-4">📝 Your Recent Bets</h2>

                    <div id="betsCarousel" className="carousel slide" data-bs-ride="carousel">
                        <div className="carousel-inner">

                            {Array.from({ length: Math.ceil(bets.length / 3) }, (_, i) => (
                                <div key={i} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
                                    <div className="row g-3 justify-content-center">
                                        {bets.slice(i * 3, i * 3 + 3).map((bet) => (
                                            <div key={bet.id} className="col-sm-6 col-md-3">
                                                <div className="card bg-dark text-light p-3 rounded-4 h-100">
                                                    <h5 className="text-uppercase fw-bold text-warning py-3">
                                                        {bet.home_team} vs {bet.away_team}
                                                    </h5>
                                                    <p className="text-uppercase fw-bold text-info py-2">
                                                        {bet.league_title}
                                                    </p>
                                                    {bet.bet_stakes.map((stake: any) => (
                                                        <p key={stake.id}>
                                                            <span className="small text-white">
                                                                {stake.bet_type}: ₦{formatCurrency(stake.stake)} @ {stake.odd}
                                                            </span>
                                                        </p>
                                                    ))}
                                                    <p className="text-white small">🕓 {bet.date_time}</p>
                                                    <p className={`small ${bet.result === 'win' ? 'text-success fw-bold text-uppercase' : 'text-danger fw-bold text-uppercase'}`}>
                                                        {bet.result}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* Carousel controls */}
                        <button className="carousel-control-prev" type="button" data-bs-target="#betsCarousel" data-bs-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Previous</span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#betsCarousel" data-bs-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Next</span>
                        </button>
                    </div>

                    <div className="text-center mt-3">
                        <Link href={route('home')} className="btn btn-outline-warning rounded-pill px-4">
                            View All Bets
                        </Link>
                    </div>
                </section>

                {/* Social Media Icons */}
                <div className="d-flex gap-3 justify-content-center mt-5">
                    <SocialIcons />
                </div>
            </div>

            {/* Profile Modal */}
            {showProfileModal && (
                <div className="modal d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.7)' }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content bg-dark text-light p-4">
                            <div className="modal-header">
                                <h5 className="modal-title text-warning">👤 Edit Profile</h5>
                                <button className="btn-close btn-close-white" onClick={() => setShowProfileModal(false)}></button>
                            </div>
                            <form onSubmit={handleProfileUpdate}>
                                <div className="modal-body row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Username</label>
                                        <input type="text" className="form-control custom-input" value={data.username} onChange={e => setData('username', e.target.value)} />
                                        {errors.username && <div className="text-danger small mt-1">{errors.username}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">First Name</label>
                                        <input type="text" className="form-control custom-input" value={data.first_name} onChange={e => setData('first_name', e.target.value)} />
                                        {errors.first_name && <div className="text-danger small mt-1">{errors.first_name}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Last Name</label>
                                        <input type="text" className="form-control custom-input" value={data.last_name} onChange={e => setData('last_name', e.target.value)} />
                                        {errors.last_name && <div className="text-danger small mt-1">{errors.last_name}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-control custom-input" value={data.email} onChange={e => setData('email', e.target.value)} />
                                        {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Old Password</label>
                                        <div className="input-group">
                                            <input
                                                type={showOldPassword ? 'text' : 'password'}
                                                className="form-control custom-input"
                                                onChange={e => setData('old_password', e.target.value)}
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() => setShowOldPassword(!showOldPassword)}
                                                tabIndex={-1}
                                            >
                                                <i className={`bi ${showOldPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                            </button>
                                        </div>
                                        {errors.old_password && (
                                            <div className="text-danger small mt-1">{errors.old_password}</div>
                                        )}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">New Password</label>
                                        <div className="input-group">
                                            <input
                                                type={showNewPassword ? 'text' : 'password'}
                                                className="form-control custom-input"
                                                onChange={e => setData('password', e.target.value)}
                                            />
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() => setShowNewPassword(!showNewPassword)}
                                                tabIndex={-1}
                                            >
                                                <i className={`bi ${showNewPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                            </button>
                                        </div>
                                        {errors.password && (
                                            <div className="text-danger small mt-1">{errors.password}</div>
                                        )}
                                    </div>
                                    <hr className="text-light" />
                                    <h6 className="text-brand-yellow">Bank Details</h6>
                                    <div className="col-md-6">
                                        <label className="form-label">Account Holder Name</label>
                                        <input type="text" className="form-control custom-input" value={data.account_holder} onChange={e => setData('account_holder', e.target.value)} />
                                        {errors.account_holder && <div className="text-danger small mt-1">{errors.account_holder}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Account Number</label>
                                        <input type="number" className="form-control custom-input" value={data.account_number} onChange={e => setData('account_number', e.target.value)} />
                                        {errors.account_number && <div className="text-danger small mt-1">{errors.account_number}</div>}
                                    </div>
                                    <div className="col-md-12">
                                        <label className="form-label">Bank Name</label>
                                        <input type="text" className="form-control custom-input" value={data.bank_name} onChange={e => setData('bank_name', e.target.value)} />
                                        {errors.bank_name && <div className="text-danger small mt-1">{errors.bank_name}</div>}
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-brand">Save Changes</button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowProfileModal(false)}>Close</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Withdraw Modal */}
            {showWithdrawModal && (
                <div className="modal d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.7)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content bg-dark text-light p-4">
                            <div className="modal-header">
                                <h5 className="modal-title text-warning">💸 Withdraw Funds</h5>
                                <button className="btn-close btn-close-white" onClick={() => setShowWithdrawModal(false)}></button>
                            </div>
                            <form onSubmit={handleWithdraw}>
                                <div className="modal-body">
                                    <label className="form-label">Withdrawal Amount (₦)</label>
                                    <input
                                        type="number"
                                        className="form-control custom-input"
                                        value={withdrawAmount}
                                        onChange={e => setWithdrawAmount(e.target.value)}
                                    />
                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-brand" disabled>Withdraw</button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowWithdrawModal(false)}>Close</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Topup Modal */}
            {showTopupModal && (
                <div className="modal d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.7)' }}>
                    <div className="modal-dialog">
                    <div className="modal-content bg-dark text-light p-4">
                        <div className="modal-header">
                        <h5 className="modal-title text-success">💳 Top Up Balance</h5>
                        <button className="btn-close btn-close-white" onClick={() => setShowTopupModal(false)}></button>
                        </div>
                        <form id="paymentForm" onSubmit={handlePaystackSubmit}>
                            <div className="modal-body">
                                <label className="form-label">Amount to Top Up (₦)</label>
                                <input
                                type="number"
                                min="100"
                                className="form-control custom-input"
                                value={topupAmount}
                                onChange={e => setTopupAmount(e.target.value)}
                                />
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="submit"
                                    className="btn btn-brand"
                                    disabled={!topupAmount || parseInt(topupAmount) < 100 || processing}
                                    >
                                    {processing ? 'Processing...' : 'Proceed to Top Up'}
                                </button>
                                <button type="button" className="btn btn-secondary" onClick={() => setShowTopupModal(false)}>Close</button>
                            </div>
                        </form>
                    </div>
                    </div>
                </div>
            )}

            {/* Bet Mode Subscription Modal */}
            {showSubscribeModal && (
                <div className="modal show d-block">
                    <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                        <h5 className="modal-title">Choose Subscription Plan</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={() => setShowSubscribeModal(false)}></button>
                        </div>
                        <div className="modal-body">
                            <p className="text-center text-danger small mt-1">Sorry! You don't have an active subscription!</p>
                            {plans.map(plan => (
                                <div key={plan.key} className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                                <div>
                                    <strong>{plan.name} Plan</strong>
                                    <div>₦{plan.price.toLocaleString()}</div>
                                </div>
                                <button className="btn btn-brand" onClick={(e) => handleSubscribe(plan.key, e)}>Subscribe Now</button>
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

export default PunterDashboard;
