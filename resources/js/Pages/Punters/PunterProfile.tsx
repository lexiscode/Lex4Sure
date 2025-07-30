import React from 'react';
import { Head } from '@inertiajs/react';
import { Punter } from '@/types';
import '../../../css/betCal.css';
import InnerLayout from '@/Layouts/InnerLayout';

interface PunterProfileProps {
    punter?: Punter;
    subscription_expiry?: string;
}

const PunterProfile = ({ punter }: PunterProfileProps) => {
    
    const getAvatarUrl = (avatarPath?: string | null) => {
        return avatarPath ? `/storage/${avatarPath}` : '/images/default-avatar.png';
    };

    return (
        <InnerLayout>
            <Head title={`${punter?.username}'s Profile`} />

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

                                {punter?.subscription && (
                                    <div className="alert alert-brand-yellow mt-4 mb-0 text-dark fw-semibold">
                                        Active Subscription: {punter.subscription.plan_name} — expires on {punter.subscription_expiry}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </InnerLayout>
    );
};

export default PunterProfile;
