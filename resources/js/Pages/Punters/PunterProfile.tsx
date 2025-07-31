import React, { useState, useEffect } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { Punter } from '@/types';
import '../../../css/betCal.css';
import InnerLayout from '@/Layouts/InnerLayout';
import { toast } from 'react-toastify';
import CountdownTimer from '@/Components/CountdownTimer';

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
}

const PunterProfile = ({ punter, subscription, auth, subscription_status, subscription_expiry }: PunterProfileProps) => {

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

    // toast message
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    return (
        <InnerLayout>
            <Head title={`${punter?.username}'s Profile`} />

            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="container py-5">
                <h1 className="text-center mb-4 display-5 fw-bold pb-5">
                    <span className="brand-highlight">Lex4ure</span> Odds
                </h1>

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
                                    </div>
                                </div>

                                <hr className="border-secondary my-4" />

                                <div className="mt-3">
                                    <h5 className="text-brand-pink mb-3">📊 Punter Stats</h5>
                                    <p className="text-secondary">Statistical breakdowns of betting performance will appear here soon.</p>
                                </div>

                                {subscription_status ? (
                                    <div className="alert alert-success mt-4 text-center">
                                        Already subscribed to this punter — <strong>you have until {subscription_expiry} before it expires.</strong>
                                    </div>
                                ) : (
                                    <div className="text-center mt-4">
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
