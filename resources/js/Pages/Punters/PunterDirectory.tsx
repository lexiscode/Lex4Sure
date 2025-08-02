import { Head, usePage, Link } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import { UserPlus, PercentCircle, Ticket } from 'lucide-react';
import { PaginatedPunters } from '@/types';
import PunterTopMenus from '@/Components/PunterTopMenus';

interface PunterDirectoryProps {
    punters: PaginatedPunters;
    subscription_expiry?: string;
}

const PunterDirectory = ({ punters }: PunterDirectoryProps) => {
    const { data, current_page, last_page, next_page_url, prev_page_url } = punters;
    return (
        <InnerLayout>
            <Head title="Punters Directory" />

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
                        <span className="brand-highlight">Lex4ure</span> Odds
                    </h1>
                    <p className="text-white fs-5 mt-3">Explore Top-Ranked Punters & Strategic Bet Experts</p>
                </div>

                {data.length === 0 ? (
                    <div className="alert alert-info text-center">No punters found.</div>
                ) : (
                    <>
                    <div className="row g-4">
                        {data.map((punter) => (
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

                                        <div className="d-flex flex-wrap justify-content-between mb-3">
                                            <span className="badge bg-warning text-dark d-flex align-items-center gap-1">
                                                <UserPlus size={14} /> {punter.subscriber_count ?? 0} Subs
                                            </span>
                                            <span className="badge bg-ash text-white d-flex align-items-center gap-1">
                                                <Ticket size={14} /> {punter.bets_count ?? 0} Bet(s)
                                            </span>
                                            <span className="badge bg-green d-flex align-items-center gap-1">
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

                    {/* Pagination Controls */}
                    <div className="d-flex justify-content-center mt-5">
                        <nav>
                            <ul className="pagination">
                                {prev_page_url && (
                                    <li className="page-item">
                                        <Link href={prev_page_url} className="page-link">Previous</Link>
                                    </li>
                                )}
                                {next_page_url && (
                                    <li className="page-item">
                                        <Link href={next_page_url} className="page-link">Next</Link>
                                    </li>
                                )}
                            </ul>
                        </nav>
                    </div>
                    </>
                )}
            </div>
        </InnerLayout>
    );
};

export default PunterDirectory;
