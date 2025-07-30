import { Head, usePage, Link } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import { Punter } from '@/types';
import '../../../css/betCal.css';


interface PunterDirectoryProps {
    punters: Punter[];
    subscription_expiry?: string;
}

const PunterDirectory = ({ punters }: PunterDirectoryProps) => {
    return (
        <InnerLayout>

            <Head title="Punters Directory" />

            <div className="container py-5">
                <h1 className="text-center mb-4 fw-bold text-white">
                    Explore Top <span className="text-warning">Punters</span>
                </h1>

                {punters.length === 0 ? (
                    <div className="alert alert-info text-center">No punters found.</div>
                ) : (
                    <div className="row g-4">
                        {punters.map((punter) => (
                            <div key={punter.id} className="col-sm-6 col-md-4 col-lg-3">
                                <div className="card bg-dark text-white h-100 border border-purple shadow-sm">
                                    <div className="card-body d-flex flex-column">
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
                                                <small className="text-muted">@{punter.username}</small>
                                            </div>
                                        </div>
                                        <p className="flex-grow-1 small text-muted">{punter.bio || 'No bio provided.'}</p>

                                        <div className="d-flex justify-content-between mb-3">
                                            <small className="text-warning">
                                                <strong>{punter.subscriber_count}</strong> Subs
                                            </small>
                                            <small>
                                                {punter.avg_win_rate ? `${punter.avg_win_rate}% Win Rate` : 'N/A'}
                                            </small>
                                        </div>

                                        <Link
                                            href={`/punters/${punter.username}`}
                                            className="btn btn-sm btn-brand w-100 mt-auto"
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
