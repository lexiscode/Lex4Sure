import { useEffect, useState, FormEventHandler } from 'react';
import { Head, usePage, Link, useForm, router  } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import { UserPlus, PercentCircle, Ticket } from 'lucide-react';
import { PaginatedPunters } from '@/types';
import PunterTopMenus from '@/Components/PunterTopMenus';
import {CustomPageProps} from '@/types/inertia';
import BackToTop from '@/Components/BackToTop';


interface PunterDirectoryProps {
    punters: PaginatedPunters & { filter?: string; query?: string; };
    subscription_expiry?: string;
    errors: Record<string, string[]>;
    status?: string;
}

const PunterDirectory = ({ punters, errors, status }: PunterDirectoryProps) => {

    const { props } = usePage<CustomPageProps>();
    const isAuthenticated = Boolean(props.auth?.user);

    const [displayedPunters, setDisplayedPunters] = useState(punters.data);
    const [nextPageUrl, setNextPageUrl] = useState(punters.next_page_url);
    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);

    const [searchQuery, setSearchQuery] = useState(punters?.query ?? '');

    const { data: formData, setData, post, processing, reset, data: registerData,
        setData: setRegisterData,
        post: registerPost,
        processing: registerProcessing,
        processing: loginProcessing,
        errors: registerErrors,
        reset: resetRegister,
    } = useForm({
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, [errors]);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    const handleRegisterSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        registerPost(route('register'), {
            onSuccess: () => {
                resetRegister();
                window.location.href = route('user-dashboard.index');
            },
        });
    };

    // cuts punters bio texts
    const truncateText = (text: string, maxLength: number) => {
        return text.length > maxLength ? text.substring(0, maxLength).trim() + '...' : text;
    };

    const loadMorePunters = () => {
    if (!nextPageUrl) return;

    setLoading(true);

    router.visit(nextPageUrl, {
        preserveScroll: true,
        preserveState: true,
        only: ['punters'],
        onSuccess: (page) => {
            const newPunters = (page as any).props.punters.data;
            setDisplayedPunters((prev) => [...prev, ...newPunters]);
            setNextPageUrl((page as any).props.punters.next_page_url);
        },
        onFinish: () => setLoading(false),
    });
};

    return (
        <InnerLayout>
            <Head title="Punters Directory" />

            <div className="position-absolute top-0 start-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                {isAuthenticated ? (
                    <>
                    </>
                ) : (
                    <>
                        {/* Homepage */}
                        <a
                            href={route('home')}
                            rel="noopener noreferrer"
                            className="btn btn-outline-warning d-flex align-items-center gap-2 px-3 py-2"
                            title="Back"
                        >
                            🏚
                            <span className="d-none d-md-inline">Home</span>
                        </a>
                    </>
                )}
            </div>

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
               <PunterTopMenus />
            </div>

            <div className="container py-5">
                <div className="text-center mb-5">
                    <h1 className="display-4 fw-bold"><span className="brand-highlight">Lex4ure</span><span className="dice-icon">🎲</span> Marketplace</h1>
                    <p className="text-white fs-5 mt-3">Explore Top-Ranked Punters & Strategic Bet Experts</p>
                </div>

                {punters.data.length === 0 ? (
                    <div className="alert alert-info text-center">No punters found.</div>
                ) : (
                    <>
                        <div className="row g-4">

                            {isAuthenticated ? (
                                <>
                                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3 mb-4">
                                        {/* Search Form */}
                                        <form
                                            onSubmit={(e) => {
                                                e.preventDefault();
                                                router.get(route('punters.search'), { q: searchQuery }, {
                                                    preserveScroll: true,
                                                    only: ['punters'],
                                                });
                                            }}
                                            className="d-flex align-items-center gap-2 w-auto justify-content-center"
                                        >
                                            <input
                                                type="text"
                                                className="form-control custom-input border-secondary rounded-pill px-4 py-2"
                                                placeholder="🔍 Search by (user)name..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                            />
                                            <button type="submit" className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                                                Search
                                            </button>
                                        </form>

                                        {/* Filter Dropdown */}
                                        <div className="d-flex align-items-center gap-2">
                                            <span className="text-white fw-semibold">Filter by:</span>
                                            <select
                                                className="form-select w-auto d-inline-block bg-dark text-white border-secondary"
                                                onChange={(e) => {
                                                    const sort = e.target.value;
                                                    window.location.href = `${route('punters.index.guest')}?sort=${sort}`;
                                                }}
                                                defaultValue={punters?.filter || 'default'}
                                            >
                                                <option value="default">Default</option>
                                                <option value="top_win_bet_rate">Top Win/Bet Rate</option>
                                                <option value="raw_win_rate">Raw Win Rate</option>
                                                <option value="weekly_longest_streak">Longest Streak (Weekly)</option>
                                                <option value="most_bets_weekly">Most Bets (Weekly)</option>
                                                <option value="most_bets_monthly">Most Bets (Monthly)</option>
                                                <option value="most_subscribers">Most Subscribers</option>
                                                <option value="new_punters">New Punters</option>
                                            </select>
                                        </div>
                                    </div>

                                    {displayedPunters.map((punter) => (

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

                                                    <p className="flex-grow-1 small text-light mb-3">{punter.bio ? truncateText(punter.bio, 100) : 'No bio provided.'}</p>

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

                                                    {isAuthenticated ? (
                                                        <Link
                                                            href={route('punters.show', punter.username)}
                                                            className="btn btn-sm btn-gradient w-100 mt-auto fw-bold rounded-pill"
                                                        >
                                                            View Profile
                                                        </Link>
                                                    ) : (
                                                        <Link
                                                            href={route('punters.show.guest', punter.username)}
                                                            className="btn btn-sm btn-gradient w-100 mt-auto fw-bold rounded-pill"
                                                        >
                                                            View Profile
                                                        </Link>
                                                    )}

                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <>
                                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3 mb-4">
                                        {/* Search Form */}
                                        <form
                                            onSubmit={(e) => {
                                                e.preventDefault();
                                                router.get(route('punters.search.guest'), { q: searchQuery }, {
                                                    preserveScroll: true,
                                                    only: ['punters'],
                                                });
                                            }}
                                            className="d-flex align-items-center gap-2 w-auto justify-content-center"
                                        >
                                            <input
                                                type="text"
                                                className="form-control custom-input border-secondary rounded-pill px-4 py-2"
                                                placeholder="🔍 Search by (user)name..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                            />
                                            <button type="submit" className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                                                Search
                                            </button>
                                        </form>

                                        {/* Filter Dropdown */}
                                        <div className="d-flex align-items-center gap-2">
                                            <span className="text-white fw-semibold">Filter by:</span>
                                            <select
                                                className="form-select w-auto d-inline-block bg-dark text-white border-secondary"
                                                onChange={(e) => {
                                                    const sort = e.target.value;
                                                    window.location.href = `${route('punters.index.guest')}?sort=${sort}`;
                                                }}
                                                defaultValue={punters?.filter || 'default'}
                                            >
                                                <option value="default">Default</option>
                                                <option value="top_win_bet_rate">Top Win/Bet Rate</option>
                                                <option value="raw_win_rate">Raw Win Rate</option>
                                                <option value="weekly_longest_streak">Longest Streak (Weekly)</option>
                                                <option value="most_bets_weekly">Most Bets (Weekly)</option>
                                                <option value="most_bets_monthly">Most Bets (Monthly)</option>
                                                <option value="most_subscribers">Most Subscribers</option>
                                                <option value="new_punters">New Punters</option>
                                            </select>
                                        </div>
                                    </div>

                                    {punters.data.map((punter) => (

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

                                                    <p className="flex-grow-1 small text-light mb-3">{punter.bio ? truncateText(punter.bio, 100) : 'No bio provided.'}</p>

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

                                                    {isAuthenticated ? (
                                                        <Link
                                                            href={route('punters.show', punter.username)}
                                                            className="btn btn-sm btn-gradient w-100 mt-auto fw-bold rounded-pill"
                                                        >
                                                            View Profile
                                                        </Link>
                                                    ) : (
                                                        <Link
                                                            href={route('punters.show.guest', punter.username)}
                                                            className="btn btn-sm btn-gradient w-100 mt-auto fw-bold rounded-pill"
                                                        >
                                                            View Profile
                                                        </Link>
                                                    )}

                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </>
                            )}

                            {nextPageUrl && (
                                <div className="text-center mt-4">
                                    <button onClick={loadMorePunters} className="btn btn-outline-light" disabled={loading}>
                                        {loading ? 'Loading...' : 'Show More'}
                                    </button>
                                </div>
                            )}

                        </div>
                    </>
                )}
            </div>

            <BackToTop />

            {/* Login Modal */}
            <div className="modal fade" id="loginModal" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Login</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={submit} className="w-full">
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        placeholder="Enter email address"
                                        className={` ${errors?.email ? 'is-valid form-control' : 'form-control custom-input'}`}
                                        autoComplete="username"
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    {errors?.email && (<p className="text-danger small mt-1">{errors.email}</p>)}
                                </div>
                                <div className="mb-5">
                                    <label className="form-label">Password</label>
                                    <div className="input-group">
                                        <input
                                            id="password"
                                            type={showLoginPassword ? 'text' : 'password'}
                                            name="password"
                                            value={formData.password}
                                            placeholder="Enter password"
                                            className={`form-control custom-input ${errors?.password ? 'is-valid' : ''}`}
                                            autoComplete="current-password"
                                            onChange={(e) => setData('password', e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowLoginPassword(!showLoginPassword)}
                                            tabIndex={-1}
                                        >
                                            <i className={`bi ${showLoginPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                        </button>
                                    </div>
                                    {errors?.password && (<p className="text-danger small mt-1">{errors.password}</p>)}
                                </div>

                                <button type="submit" className="btn btn-brand w-100" disabled={loginProcessing}>
                                    {loginProcessing ? 'Logging in...' : 'Login'}
                                </button>

                                <div className="mt-2 text-center">
                                    <a
                                        href='#'
                                        className="text-decoration-none text-warning-emphasis small"
                                    >
                                        Forgot Password?
                                    </a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Register Modal */}
            <div className="modal fade" id="registerModal" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Register</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">

                            <form onSubmit={handleRegisterSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Username</label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={registerData.username}
                                        onChange={(e) => setRegisterData('username', e.target.value)}
                                        className={`form-control custom-input ${registerErrors.username ? 'is-invalid' : ''}`}
                                    />
                                    {registerErrors.username && <div className="text-danger small mt-1">{registerErrors.username}</div>}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={registerData.email}
                                        onChange={(e) => setRegisterData('email', e.target.value)}
                                        className={`form-control custom-input ${registerErrors.email ? 'is-invalid' : ''}`}
                                    />
                                    {registerErrors.email && <div className="text-danger small mt-1">{registerErrors.email}</div>}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <div className="input-group">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={registerData.password}
                                            onChange={(e) => setRegisterData('password', e.target.value)}
                                            className={`form-control custom-input ${registerErrors.password ? 'is-valid' : ''}`}
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowPassword(!showPassword)}
                                            tabIndex={-1}
                                        >
                                            <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                        </button>
                                    </div>
                                    {registerErrors.password && (
                                        <div className="text-danger small mt-1">{registerErrors.password}</div>
                                    )}
                                </div>

                                <div className="mb-5">
                                    <label className="form-label">Confirm Password</label>
                                    <div className="input-group">
                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            name="password_confirmation"
                                            value={registerData.password_confirmation}
                                            onChange={(e) => setRegisterData('password_confirmation', e.target.value)}
                                            className={`form-control custom-input ${registerErrors.password_confirmation ? 'is-valid' : ''}`}
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            tabIndex={-1}
                                        >
                                            <i className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                        </button>
                                    </div>
                                    {registerErrors.password_confirmation && (
                                        <div className="text-danger small mt-1">{registerErrors.password_confirmation}</div>
                                    )}
                                </div>

                                <button type="submit" className="btn btn-brand w-100" disabled={registerProcessing}>
                                    {registerProcessing ? 'Registering...' : 'Register'}
                                </button>
                            </form>


                        </div>
                    </div>
                </div>
            </div>
        </InnerLayout>
    );
};

export default PunterDirectory;
