import { useEffect, useState, FormEventHandler } from 'react';
import InnerLayout from '../../Layouts/InnerLayout';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
import { toast } from 'react-toastify';
import SocialIcons from '@/Components/SocialIcons';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../../../css/betCal.css';


const Home = ({ status, errors, registeredUsersCount, onlineUsersCount, winningBets }: { status?: string, errors: Record<string, string[]>, registeredUsersCount: number, onlineUsersCount: number, winningBets: any[] }) => {

    console.log('Winning Bets:', winningBets);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);

    const { data, setData, post, processing, reset, data: registerData,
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

    // toast message
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    const getAvatarUrl = (avatarPath?: string | null) => {
        return avatarPath ? `/storage/${avatarPath}` : '/images/default-avatar.png';
    };

    return (
        <InnerLayout>
            <Head title='Home' />
            <div className="container-fluid px-3 bg-brand-dark text-white">

            {/* Hero Section */}
            <section className="text-center py-5">
                <h1 className="display-3 fw-bold"><span className="brand-highlight">Lex4ure</span><span>🎲</span> Marketplace</h1>
                <p className="lead mb-4">Follow expert punters. Unlock winning strategies. Bet with more of logic, than luck.</p>
                <div className="mb-4 d-flex flex-wrap justify-content-center gap-3">
                    <button className="btn btn-brand px-4" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
                    <button className="btn btn-outline-light px-4" data-bs-toggle="modal" data-bs-target="#registerModal">Register</button>
                </div>
            </section>

            {/* Real-Time Wins Slider */}
            <section className="py-5 bg-black rounded-4 mb-5 px-3">
                <h4 className="text-center brand-highlight mb-4">🔥Recent Wins by Our Punters🔥</h4>
                <Slider
                    autoplay
                    arrows={false}
                    dots={true}
                    slidesToShow={3}
                    responsive={[
                    { breakpoint: 768, settings: { slidesToShow: 1 } },
                    { breakpoint: 992, settings: { slidesToShow: 2 } },
                    ]}
                >
                    {winningBets.map((bet) => (
                    <div
                        key={bet.id}
                        className="rounded-4 bg-gradient text-white p-4 mx-2 shadow-lg"
                        style={{
                        background: 'linear-gradient(135deg, #6a00f4 0%, #9d00ff 100%)',
                        minHeight: '180px',
                        }}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-2">
                        <strong className="text-warning">@{bet.punter}</strong>
                        <small className="text-light">{new Date(bet.date_time).toLocaleDateString()}</small>
                        </div>

                        <div className="mb-2">
                        <h6 className="mb-1 text-uppercase text-info fw-bold">{bet.league_title}</h6>
                        <p className="mb-0">
                            <span className="fw-semibold">{bet.home_team}</span> vs{' '}
                            <span className="fw-semibold">{bet.away_team}</span>
                        </p>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="badge bg-success fs-6">
                                🏆 Won ₦{Number(bet.gross_profit).toLocaleString()}
                            </span>
                            <img
                                src={getAvatarUrl(bet.punter_avatar)}
                                alt={bet.punter}
                                className="rounded-circle me-3"
                                style={{ width: '50px', height: '50px', objectFit: 'cover', border: '2px solid #fff' }}
                            />
                        </div>
                    </div>
                    ))}
                </Slider>
            </section>

            {/* Tools & Features */}
            <section className="text-center py-4">
                <h2 className="brand-white mb-5">TOOLS & FEATURES</h2>
                <div className="row g-4 justify-content-center">
                    {[
                    { icon: '🎯', title: 'Both Odds Profit', desc: 'Guarantee profit regardless of outcome' },
                    { icon: '🧮', title: 'Dutching Calculators', desc: 'Stake efficiently across multiple odds picks' },
                    { icon: '🛡️', title: 'Stop Loss Mode', desc: 'Set risk limits to protect capital & boost profits' },
                    { icon: '📊', title: 'Risk-Reward Simulator', desc: 'Simulate odds vs confidence' },
                    { icon: '💸', title: 'Cashout Helper', desc: "Helps decide when it's best to pull out live earnings" },
                    { icon: '🔐', title: 'Safe Mode', desc: 'Protect capital if expected win losses' },

                    ].map((tool, idx) => (
                    <div className="col-sm-6 col-lg-3" key={idx}>
                        <div className="card bg-black text-white border-0 rounded-4 h-100 shadow hover-card p-3">
                        <div className="display-5">{tool.icon}</div>
                        <h5 className="mt-3">{tool.title}</h5>
                        <p className="small text-white">{tool.desc}</p>
                        </div>
                    </div>
                    ))}
                </div>
            </section>

            {/* Stats & Trust Metrics */}
            <section className="py-5 my-5 bg-black text-light border-top border-secondary">
                <h2 className="mb-5 text-white text-uppercase fw-bold text-center">
                    Why Bettors <span className="brand-highlight">Trust Us</span>
                </h2>

                <div className="row justify-content-center g-4">
                    {[
                    {
                        icon: 'users',
                        value: `+${registeredUsersCount.toLocaleString()}`,
                        label: 'Users Registered',
                    },
                    {
                        icon: 'wifi',
                        value: `${onlineUsersCount.toLocaleString()}`,
                        label: 'Online Now',
                    },
                    {
                        icon: 'trending-up',
                        value: '₦15M+',
                        label: 'Profits Tracked',
                    },
                    {
                        icon: 'check-circle',
                        value: '90%+',
                        label: 'Accuracy Rate',
                    },
                    {
                        icon: 'cpu',
                        value: '5+',
                        label: 'AI Strategies',
                    },
                    {
                        icon: 'zap',
                        value: '85%',
                        label: 'Instant Bet Advice',
                    },
                    ].map((stat, i) => (
                    <div key={i} className="col-6 col-md-4 col-lg-2">
                        <div className="stat-card bg-gradient text-white text-center p-4 rounded-4 shadow h-100">
                        <div className="mb-2">
                            <i className={`lucide lucide-${stat.icon} fs-2 text-warning`}></i>
                        </div>
                        <h4 className="mb-1 fw-bold">{stat.value}</h4>
                        <small className="text-light">{stat.label}</small>
                        </div>
                    </div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-5 text-white border-top border-secondary">
                <h2 className="text-center text-uppercase fw-bold mb-5">
                    What Our <span className="brand-highlight">Punters Say</span>
                </h2>

                {/* Desktop View Carousel */}
                <div className="d-none d-md-block">
                    <div id="testimonialCarouselDesktop" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner px-3">
                        {[
                        [
                            {
                            text: "Lex4Sure helped me stop losing blindly. I finally understand how to hedge!",
                            author: "Adekunle M.",
                            image: "/avatars/adekunle.jpg",
                            },
                            {
                            text: "Brilliant calculator! I now know when odds guarantee a win.",
                            author: "Sarah E.",
                            image: "/avatars/sarah.jpg",
                            },
                        ],
                        [
                            {
                            text: "I turned consistent losses into strategic profits.",
                            author: "Daniel O.",
                            image: "/avatars/daniel.jpg",
                            },
                            {
                            text: "I now bet smarter and more confidently thanks to Lex4Sure!",
                            author: "Chinedu B.",
                            image: "/avatars/chinedu.jpg",
                            },
                        ],
                        ].map((group, i) => (
                        <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={`desktop-${i}`}>
                            <div className="row justify-content-center gap-4">
                            {group.map((t, j) => (
                                <div className="col-md-5" key={j}>
                                <div className="testimonial-card bg-dark-subtle p-4 rounded-4 shadow text-center h-100">
                                    <div className="quote-icon mb-3 text-warning fs-1">“</div>
                                    <p className="fst-italic mb-4 text-light">{t.text}</p>
                                    <div className="d-flex flex-column align-items-center">
                                    <img
                                        src={t.image}
                                        alt={t.author}
                                        className="rounded-circle mb-2"
                                        style={{ width: "60px", height: "60px", objectFit: "cover" }}
                                    />
                                    <strong className="text-white">{t.author}</strong>
                                    </div>
                                </div>
                                </div>
                            ))}
                            </div>
                        </div>
                        ))}
                    </div>

                    <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarouselDesktop" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarouselDesktop" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                    </div>
                </div>

                {/* Mobile View Carousel */}
                <div className="d-block d-md-none">
                    <div id="testimonialCarouselMobile" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner px-3">
                        {[
                        {
                            text: "Lex4Sure helped me stop losing blindly. I finally understand how to hedge!",
                            author: "Adekunle M.",
                            image: "/avatars/adekunle.jpg",
                        },
                        {
                            text: "Brilliant calculator! I now know when odds guarantee a win.",
                            author: "Sarah E.",
                            image: "/avatars/sarah.jpg",
                        },
                        {
                            text: "I turned consistent losses into strategic profits.",
                            author: "Daniel O.",
                            image: "/avatars/daniel.jpg",
                        },
                        {
                            text: "I now bet smarter and more confidently thanks to Lex4Sure!",
                            author: "Chinedu B.",
                            image: "/avatars/chinedu.jpg",
                        },
                        ].map((t, i) => (
                        <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={`mobile-${i}`}>
                            <div className="row justify-content-center">
                            <div className="col-10">
                                <div className="testimonial-card bg-dark-subtle p-4 rounded-4 shadow text-center h-100">
                                <div className="quote-icon mb-3 text-warning fs-1">“</div>
                                <p className="fst-italic mb-4 text-light">{t.text}</p>
                                <div className="d-flex flex-column align-items-center">
                                    <img
                                    src={t.image}
                                    alt={t.author}
                                    className="rounded-circle mb-2"
                                    style={{ width: "60px", height: "60px", objectFit: "cover" }}
                                    />
                                    <strong className="text-white">{t.author}</strong>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                        ))}
                    </div>

                    <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarouselMobile" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarouselMobile" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                    </div>
                </div>
            </section>

            {/* Watch Video */}
            <div className="text-center mb-5 py-5">
            <button className="btn btn-brand px-4" data-bs-toggle="modal" data-bs-target="#videoModal">🎬 Watch Intro Video</button>
            </div>

            {/* Beta Ribbon */}
            <div className="beta-ribbon">BETA</div>

            {/* Footer */}
            <footer className="py-4 border-top border-secondary text-center">
            <div className="d-flex justify-content-center gap-3 mb-3">
                <SocialIcons />
            </div>
            <small className="text-white">© {new Date().getFullYear()} Lex4Sure • All rights reserved</small>
            </footer>
        </div>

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
                                        value={data.email}
                                        placeholder="Enter email address"
                                        className={` ${errors.email ? 'is-valid form-control' : 'form-control custom-input'}`}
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
                                            value={data.password}
                                            placeholder="Enter password"
                                            className={`form-control custom-input ${errors.password ? 'is-valid' : ''}`}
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

            {/* Video Modal */}
            <div className="modal fade" id="videoModal" tabIndex={-1}>
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Intro Video</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body p-0">
                            <div className="ratio ratio-16x9">
                                <iframe src="https://www.youtube.com/embed/r3KbCiFaBF8" allowFullScreen></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </InnerLayout>

    );
};

export default Home;
