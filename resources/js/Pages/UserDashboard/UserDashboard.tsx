import React, { useState, useRef, useEffect } from 'react';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import { LogOut } from 'lucide-react';
import { Tooltip } from 'bootstrap';
import CountdownTimer from '@/Components/CountdownTimer';
import { toast } from 'react-toastify';
import SocialIcons from '@/Components/SocialIcons';
import { Bet } from '@/types';
import { formatCurrency } from '@/Helpers/currency';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

interface UserDashboardProps {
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
    bets: Bet[];
}

const UserDashboard = ({ user, balance, referral_code, referral_count, subscription_status, subscription_expiry, bets }: UserDashboardProps) => {
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showTopupModal, setShowTopupModal] = useState(false);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [topupAmount, setTopupAmount] = useState('');

    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);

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
        post(route('user-profile.update'), {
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
                window.location.href = `/user/callback?reference=${response.reference}`;
            },
        });

        handler.openIframe();
    };

    const handleWithdraw = (e: React.FormEvent) => {
        e.preventDefault();
        setData('amount', withdrawAmount);
        post(route('withdraw.request'), { preserveScroll: true });
    };


    const linkRef = useRef<HTMLDivElement>(null);
    const referralLink = `https://lex4ure.com/?ref=${referral_code}`;
    const showTooltip = (ref: React.RefObject<HTMLDivElement>, message: string) => {
        if (!ref.current) return;
        const tooltip = new Tooltip(ref.current, {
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

    // Slick carousel settings
    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 4000,
    };

    return (
        <InnerLayout>
            <Head title="Dashboard" />

            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="container py-5 text-center text-light">
                <h1 className="gradient-header fw-bold mb-4">Welcome, {user.username.split(' ')[0]}!👋</h1>

                <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                    {/* All Punters Button */}
                    <a
                        href={route('punters.index')}
                        className="btn btn-outline-warning d-flex align-items-center gap-2 px-3 py-2"
                        title="All Punders"
                    >
                        👤
                        <span className="d-none d-md-inline">All Punters</span>
                    </a>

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
                        <code className="text-white">{referralLink}</code>
                    </div>
                </div>

                <div className="d-flex mb-5 justify-content-center">
                    {/* Latest Bets from Your Subscribed Punters */}
                    {bets.length > 0 && (
                        <section className="container mb-5">
                            <h5 className="text-center text-uppercase gradient-header mb-4">
                                🔥Latest Bets from Your Subscribed Punters🔥
                            </h5>

                            <div id="subscribedBetsCarousel" className="carousel slide" data-bs-ride="carousel">
                                <div className="carousel-inner">

                                    {Array.from({ length: Math.ceil(bets.length / 2) }, (_, i) => (
                                        <div key={i} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
                                            <div className="row g-4 justify-content-center">
                                                {bets.slice(i * 2, i * 2 + 2).map((bet) => (
                                                    <div key={bet.id} className="col-md-6">
                                                        <div
                                                            className="p-3 rounded-4 shadow-sm h-100"
                                                            style={{
                                                                background: 'linear-gradient(145deg, #1e1e2f, #2c2c3e)',
                                                                border: '1px solid #805ad5',
                                                                color: '#fff',
                                                            }}
                                                        >
                                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                                <span className="badge bg-purple text-white">{bet.league_title}</span>
                                                                <small>🕒 {new Date(bet.date_time).toLocaleString()}</small>
                                                            </div>

                                                            <div className="fs-6 mb-2">
                                                                <strong>{bet.home_team}</strong> vs <strong>{bet.away_team}</strong>
                                                            </div>

                                                            {bet.bet_stakes.map((stake: any) => (
                                                                <p key={stake.id}>
                                                                    <span className="small text-white">
                                                                        {stake.bet_type}: ₦{formatCurrency(stake.stake)} @ {stake.odd}
                                                                    </span>
                                                                </p>
                                                            ))}

                                                            <div>
                                                                <small className="text-warning">Posted by: <strong>{bet.punter_username}</strong></small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}

                                </div>

                                {/* Carousel controls */}
                                <button className="carousel-control-prev" type="button" data-bs-target="#subscribedBetsCarousel" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#subscribedBetsCarousel" data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        </section>
                    )}
                </div>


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

        </InnerLayout>
    );
};

export default UserDashboard;
