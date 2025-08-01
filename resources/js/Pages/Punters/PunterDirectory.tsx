import { Head, usePage, Link } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import { Punter } from '@/types';
import '../../../css/betCal.css';
import { UserPlus, PercentCircle } from 'lucide-react';

interface PunterDirectoryProps {
    punters: Punter[];
    subscription_expiry?: string;
}

const PunterDirectory = ({ punters }: PunterDirectoryProps) => {
    return (
        <InnerLayout>
            <Head title="Punters Directory" />

            <div className="container py-5">
                <div className="text-center mb-5">
                    <h1 className="display-5 fw-bold text-white">
                        <span className="brand-highlight">Lex4Sure</span> Odds
                    </h1>
                    <p className="text-white fs-5 mt-3">Explore Top-Ranked Punters & Strategic Bet Experts</p>
                </div>

                {punters.length === 0 ? (
                    <div className="alert alert-info text-center">No punters found.</div>
                ) : (
                    <div className="row g-4">
                        {punters.map((punter) => (
                            <div key={punter.id} className="col-sm-6 col-md-4 col-lg-3">
                                <div className="card bg-dark text-white h-100 border-0 shadow rounded-4 position-relative hover-card">
                                    <div className="card-body d-flex flex-column p-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <img
                                                src={punter.avatar_url || '/images/default-avatar.png'}
                                                alt={punter.username}
                                                className="rounded-circle me-3 border border-purple"
                                                width="60"
                                                height="60"
                                            />
                                            <div>
                                                <h5 className="mb-0 fw-semibold">{punter.first_name} {punter.last_name}</h5>
                                                <small className="text-secondary">@{punter.username}</small>
                                            </div>
                                        </div>

                                        <p className="flex-grow-1 small text-light mb-3">{punter.bio || 'No bio provided.'}</p>

                                        <div className="d-flex justify-content-between mb-3">
                                            <span className="badge bg-warning text-dark d-flex align-items-center gap-1">
                                                <UserPlus size={14} /> {punter.subscriber_count ?? 0} Subs
                                            </span>
                                            <span className="badge bg-purple d-flex align-items-center gap-1">
                                                <PercentCircle size={14} /> {punter.avg_win_rate ?? 'N/A'}% Wins
                                            </span>
                                        </div>

                                        <Link
                                            href={`/punters/${punter.username}`}
                                            className="btn btn-sm btn-gradient w-100 mt-auto fw-bold rounded-pill"
                                        >
                                            View Profile
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </InnerLayout>
    );
};

export default PunterDirectory;
