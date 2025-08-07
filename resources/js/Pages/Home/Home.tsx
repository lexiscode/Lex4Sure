import { useEffect, useState, FormEventHandler } from 'react';
import InnerLayout from '../../Layouts/InnerLayout';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
import { toast } from 'react-toastify';
import SocialIcons from '@/Components/SocialIcons';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../../../css/betCal.css';


const Home = ({ status, errors, registeredUsersCount, onlineUsersCount, winningBets, topPunters, faqs, longestStreakPunters }: { status?: string, errors: Record<string, string[]>, registeredUsersCount: number, onlineUsersCount: number, winningBets: any[], topPunters: any[], faqs: any[], longestStreakPunters:any[] }) => {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const [is18Confirmed, setIs18Confirmed] = useState(false);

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
                    <h1 className="display-3 fw-bold"><span className="brand-highlight">Lex4ure</span><span className="dice-icon">🎲</span> Marketplace</h1>
                    <p className="lead mb-4">Follow expert punters. Unlock winning strategies. Bet with more of logic, than luck.</p>
                    <div className="mb-4 d-flex flex-wrap justify-content-center gap-3">
                        <button className="btn btn-brand px-4" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
                        <button className="btn btn-outline-light px-4" data-bs-toggle="modal" data-bs-target="#registerModal">Register</button>
                    </div>
                    <div className="text-center">
                        <div className="text-center">
                            <button className="btn play-button" data-bs-toggle="modal" data-bs-target="#videoModal" aria-label="Play Video">
                                <i className="fas fa-play"></i>
                            </button>
                        </div>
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
                    <h2 className="text-center text-uppercase fw-bold mb-5">TOOLS <span className="brand-highlight">&</span> FEATURES</h2>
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
                                image: "https://static.vecteezy.com/system/resources/previews/048/216/761/non_2x/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png",
                                },
                                {
                                text: "Brilliant calculator! I now know when odds guarantee a win.",
                                author: "Sarah E.",
                                image: "https://img.freepik.com/free-psd/3d-illustration-person-with-sunglasses_23-2149436188.jpg?semt=ais_hybrid&w=740&q=80",
                                },
                            ],
                            [
                                {
                                text: "I turned consistent losses into strategic profits.",
                                author: "Daniel O.",
                                image: "https://www.pngarts.com/files/11/Avatar-PNG-Photo.png",
                                },
                                {
                                text: "I now bet smarter and more confidently thanks to Lex4Sure!",
                                author: "Chinedu B.",
                                image: "https://icons.veryicon.com/png/o/miscellaneous/user-avatar/user-avatar-female-9.png",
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

                {/* How It Works */}
                <section className="py-5 bg-black text-white">
                    <div className="container text-center">
                        <h2 className="text-center text-uppercase fw-bold mb-5">How It <span className="brand-highlight">Works</span></h2>
                        <p className="lead text-secondary mb-5">Simple steps to smarter, more profitable betting</p>

                        <div className="row g-4">
                        {[
                            {
                            icon: "bi-person-check",
                            title: "1. Choose Your Punter",
                            text: "Explore top-rated punters and subscribe to the one with the best track record."
                            },
                            {
                            icon: "bi-lightning-charge",
                            title: "2. Get Instant Access",
                            text: "Access all predictions and winning strategies directly from your dashboard."
                            },
                            {
                            icon: "bi-bar-chart-line",
                            title: "3. Place Smarter Bets",
                            text: "Punters use tools like Dual-Profit, Dutching, and a lot more to win with confidence."
                            },
                            {
                            icon: "bi-trophy",
                            title: "4. Track Wins & Profits",
                            text: "Monitor your performance, cash out smartly, and celebrate consistent wins."
                            },
                        ].map((step, i) => (
                            <div key={i} className="col-md-6 col-lg-3">
                            <div className="card bg-dark border-0 h-100 shadow-sm rounded-4 p-4">
                                <div className="mb-3">
                                <i className={`bi ${step.icon} text-warning fs-1`}></i>
                                </div>
                                <h5 className="fw-bold text-white mb-2">{step.title}</h5>
                                <p className="text-secondary small">{step.text}</p>
                            </div>
                            </div>
                        ))}
                        </div>
                    </div>
                </section>

                {/* Become a Punter */}
                <section className="punter-banner-section text-white py-5 mt-5 mb-5">
                    <div className="container text-center">
                        <h2 className="display-5 fw-bold mb-3">🎯 Want to Be a Punter on Lex4ure?</h2>
                        <p className="lead mb-4">
                        Join our elite community of verified tipsters and monetize your winning strategies.
                        We’re always looking for smart, consistent punters.
                        </p>
                        <button className="btn btn-warning btn-lg px-4 py-2 rounded-pill shadow-sm" data-bs-toggle="modal" data-bs-target="#punterApplicationModal">
                        Apply Now
                        </button>
                    </div>
                </section>

                {/* Top Predictors Carousel */}
                <section className="py-5 bg-black text-white border-top border-secondary">
                    <div className="container">
                        <h2 className="text-center text-uppercase fw-bold mb-5">Meet Top Punters <span className="brand-highlight">This Week</span></h2>
                        <Slider
                        dots={true}
                        infinite={true}
                        speed={500}
                        slidesToShow={4}
                        slidesToScroll={1}
                        autoplay={true}
                        autoplaySpeed={4000}
                        responsive={[
                            {
                            breakpoint: 992,
                            settings: {
                                slidesToShow: 2,
                            },
                            },
                            {
                            breakpoint: 576,
                            settings: {
                                slidesToShow: 1,
                            },
                            },
                        ]}
                        >
                        {topPunters.map((punter, index) => {
                            const crownColors = ['#ffd700', '#c0c0c0', '#cd7f32'];
                            const showCrown = index < 3;
                            return (
                            <div key={punter.id} className="px-3">
                                <div className="card bg-dark text-white h-100 shadow-lg border-0 rounded-4 p-3 position-relative hover-card">
                                    {showCrown && (
                                        <div className="position-absolute top-0 end-0 p-2">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="28"
                                            height="28"
                                            fill={crownColors[index]}
                                            className="bi bi-award-fill"
                                            viewBox="0 0 16 16"
                                        >
                                            <path d="M9.669.864 8 0 6.331.864 5.803 2.67 4 3.215l1.458 1.567-.164 2.32L8 6.417l2.706.685-.164-2.32L12 3.215 10.197 2.67 9.669.864zM4.58 9.93a5.982 5.982 0 0 0 2.615.847L8 14.5l.805-3.723a5.982 5.982 0 0 0 2.615-.847l2.6 2.6-.708 3.007L10.97 14.25l-2.97 1.037-2.97-1.037-1.342 1.286-.708-3.007 2.6-2.6z" />
                                        </svg>
                                        </div>
                                    )}
                                    <div className="text-center">
                                        <img
                                        src={getAvatarUrl(punter.avatar_url)}
                                        alt={punter.username}
                                        className="rounded-circle mb-3 border border-3 border-warning"
                                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                                        />
                                        <h5 className="fw-bold mb-1">{punter.username}</h5>
                                        {punter.is_tie ? (
                                            <span className="badge bg-warning text-dark mb-2">Tie with #{(index - 1) + 1}</span>
                                        ) : (
                                            <span className="badge bg-primary mb-2">#{punter.rank}</span>
                                        )}
                                        <p className="text-white small mb-2">#{index + 1} Match Analyst</p>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center px-2 mt-3">
                                        <div className="text-center">
                                            <small className="text-white">Win Rate</small>
                                            <div className="fs-5 fw-bold text-success">{punter.weekly_win_rate}%</div>
                                        </div>
                                        <div className="text-center">
                                            <small className="text-white">Bets</small>
                                            <div className="fs-5 fw-bold text-info">{punter.total_bets}</div>
                                        </div>
                                        <div className="text-center">
                                            <small className="text-white">Subscribers</small>
                                            <div className="fs-5 fw-bold text-warning">{punter.subscribers_count}</div>
                                        </div>
                                    </div>
                                    <div className="text-center mt-3">
                                        <a
                                        href={route('punters.show.guest', punter.username)}
                                        className="btn btn-outline-warning btn-sm rounded-pill px-3"
                                        >
                                        View Profile
                                        </a>
                                    </div>
                                </div>
                            </div>
                            );
                        })}
                        </Slider>
                    </div>
                </section>

                {/* Longest Streak Carousel */}
                <section className="py-5 bg-black text-white border-top border-secondary">
                    <div className="container">
                        <h2 className="text-center text-uppercase fw-bold mb-5">Longest Streak <span className="brand-highlight">This Week</span></h2>
                        <Slider
                        dots={true}
                        infinite={true}
                        speed={500}
                        slidesToShow={4}
                        slidesToScroll={1}
                        autoplay={true}
                        autoplaySpeed={4000}
                        responsive={[
                            {
                            breakpoint: 992,
                            settings: {
                                slidesToShow: 2,
                            },
                            },
                            {
                            breakpoint: 576,
                            settings: {
                                slidesToShow: 1,
                            },
                            },
                        ]}
                        >
                        {longestStreakPunters.map((punter, index) => {
                            const crownColors = ['#ffd700', '#c0c0c0', '#cd7f32'];
                            const showCrown = index < 3;
                            return (
                            <div key={punter.id} className="px-3">
                                <div className="card bg-dark text-white h-100 shadow-lg border-0 rounded-4 p-3 position-relative hover-card">
                                    {showCrown && (
                                        <div className="position-absolute top-0 end-0 p-2">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="28"
                                            height="28"
                                            fill={crownColors[index]}
                                            className="bi bi-award-fill"
                                            viewBox="0 0 16 16"
                                        >
                                            <path d="M9.669.864 8 0 6.331.864 5.803 2.67 4 3.215l1.458 1.567-.164 2.32L8 6.417l2.706.685-.164-2.32L12 3.215 10.197 2.67 9.669.864zM4.58 9.93a5.982 5.982 0 0 0 2.615.847L8 14.5l.805-3.723a5.982 5.982 0 0 0 2.615-.847l2.6 2.6-.708 3.007L10.97 14.25l-2.97 1.037-2.97-1.037-1.342 1.286-.708-3.007 2.6-2.6z" />
                                        </svg>
                                        </div>
                                    )}
                                    <div className="text-center">
                                        <img
                                        src={getAvatarUrl(punter.avatar_url)}
                                        alt={punter.username}
                                        className="rounded-circle mb-3 border border-3 border-warning"
                                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                                        />
                                        <h5 className="fw-bold mb-1">{punter.username}</h5>
                                        {punter.is_tie ? (
                                            <span className="badge bg-warning text-dark mb-2">Tie with #{(index - 1) + 1}</span>
                                        ) : (
                                            <span className="badge bg-primary mb-2">#{punter.rank}</span>
                                        )}
                                        <p className="text-white small mb-2">#{index + 1} Match Analyst</p>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center px-2 mt-3">
                                        <div className="text-center">
                                            <small className="text-white">Win Rate</small>
                                            <div className="fs-5 fw-bold text-success">{punter.weekly_win_rate}%</div>
                                        </div>
                                        <div className="text-center">
                                            <small className="text-white">Bets</small>
                                            <div className="fs-5 fw-bold text-info">{punter.total_bets}</div>
                                        </div>
                                        <div className="text-center">
                                            <small className="text-white">Subscribers</small>
                                            <div className="fs-5 fw-bold text-warning">{punter.subscribers_count}</div>
                                        </div>
                                    </div>
                                    <div className="text-center mt-3">
                                        <a
                                        href={route('punters.show.guest', punter.username)}
                                        className="btn btn-outline-warning btn-sm rounded-pill px-3"
                                        >
                                        View Profile
                                        </a>
                                    </div>
                                </div>
                            </div>
                            );
                        })}
                        </Slider>
                        <div className="text-center mt-4">
                            <Link href={route('punters.index.guest')} className="btn btn-outline-warning rounded-pill px-4">
                                View All Punters
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Trust, Security & Support */}
                <section className="py-5 bg-brand-dark text-white border-top border-secondary">
                    <div className="container">
                        <div className="text-center mb-5">
                        <h2 className="display-6 fw-bold brand-highlight">Trust, Security & Support</h2>
                        <p className="text-white lead">You’re in safe hands with us</p>
                        </div>

                        <div className="row g-4 text-center">
                        <div className="col-md-4">
                            <div className="bg-black rounded-4 p-4 shadow-sm h-100">
                            <i className="bi bi-lock-fill text-warning fs-2 mb-3"></i>
                            <h5 className="fw-bold text-white">Secure Payments</h5>
                            <p className="text-secondary small">All transactions are encrypted and processed through trusted payment gateways.</p>
                            <div className="d-flex justify-content-center gap-2 mt-2">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Paystack.png/1200px-Paystack.png" alt="Paystack" height="32" />
                                <img src="https://pngimg.com/d/visa_PNG4.png" alt="Visa" height="32" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/2560px-MasterCard_Logo.svg.png" alt="MasterCard" height="32" />
                            </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="bg-black rounded-4 p-4 shadow-sm h-100">
                            <i className="bi bi-shield-lock-fill text-warning fs-2 mb-3"></i>
                            <h5 className="fw-bold text-white">Privacy Guaranteed</h5>
                            <p className="text-secondary small">We never share your data. Your activity and personal info stay 100% confidential.</p>
                            <div className="badge bg-secondary-subtle text-success mt-2">SSL Secured</div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="bg-black rounded-4 p-4 shadow-sm h-100">
                            <i className="bi bi-headset text-warning fs-2 mb-3"></i>
                            <h5 className="fw-bold text-white">24/7 Support</h5>
                            <p className="text-secondary small">Our friendly support team is always here to help. Feel free to reach out anytime.</p>
                            <a href={route('home')} className="btn btn-outline-warning btn-sm mt-2">Contact Support</a>
                            </div>
                        </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="bg-dark text-light py-5">
                    <div className="container">
                        <div className="text-center mb-5">
                        <h2 className="display-6 fw-bold text-warning">Frequently Asked Questions</h2>
                        <p className="lead text-white">
                            Got questions? We’ve got answers. Learn more about how Lex4ure works.
                        </p>
                        </div>

                        <div className="accordion accordion-flush" id="faqAccordion">
                        {faqs.map((faq, index) => (
                            <div className="accordion-item bg-dark border border-secondary rounded-3 mb-3" key={index}>
                            <h2 className="accordion-header">
                                <button
                                className="accordion-button collapsed bg-dark text-light fw-semibold"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#faq-${index}`}
                                aria-expanded="false"
                                aria-controls={`faq-${index}`}
                                >
                                {faq.question}
                                </button>
                            </h2>
                            <div
                                id={`faq-${index}`}
                                className="accordion-collapse collapse"
                                data-bs-parent="#faqAccordion"
                            >
                                <div className="accordion-body text-secondary">{faq.answer}</div>
                            </div>
                            </div>
                        ))}
                        </div>
                    </div>
                </section>

                {/* Beta Ribbon */}
                <div className="beta-ribbon">BETA</div>

                {/* Footer */}
                <footer className="bg-dark text-white pt-5 pb-3 border-top border-secondary mt-5">
                    <div className="container">
                        <div className="row text-center text-md-start">
                        {/* Logo & Description */}
                        <div className="col-md-4 mb-4">
                            <h5 className="mb-2 fw-bold"><span className="brand-highlight">Lex4ure</span><span className="dice-icon-footer">🎲</span> Marketplace</h5>
                            <p className="text-secondary small small">
                            The #1 betting strategy marketplace and a social prediction platform that helps you follow expert punters, subscribe to winning strategies, and bet smarter with logic.
                            </p>
                            <div className="d-flex justify-content-center justify-content-md-start gap-3">
                            <SocialIcons />
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="col-md-2 mb-4">
                            <h6 className="text-uppercase fw-bold">Quick Links</h6>
                            <ul className="list-unstyled small">
                            <li><a href={route('home')} className="text-secondary small text-decoration-none">Home</a></li>
                            <li><a href="#how-it-works" className="text-secondary small text-decoration-none">How It Works</a></li>
                            <li><a href="#marketplace" className="text-secondary small text-decoration-none">Marketplace</a></li>
                            <li><a href="#pricing" className="text-secondary small text-decoration-none">Pricing</a></li>
                            </ul>
                        </div>

                        {/* Legal */}
                        <div className="col-md-3 mb-4">
                            <h6 className="text-uppercase fw-bold">Legal</h6>
                            <ul className="list-unstyled small">
                            <li><a href={route('home')} className="text-secondary small text-decoration-none">About Us</a></li>
                            <li><a href={route('home')} className="text-secondary small text-decoration-none">Privacy Policy</a></li>
                            <li><a href={route('home')} className="text-secondary small text-decoration-none">Terms & Conditions</a></li>
                            <li><a href={route('home')} className="text-secondary small text-decoration-none">Contact Support</a></li>
                            </ul>
                        </div>

                        {/* Trust / Verified Info */}
                        <div className="col-md-3 mb-4">
                            <h6 className="text-uppercase fw-bold">Trust & Safety</h6>
                            <ul className="list-unstyled small text-secondary small">
                            <li><span className="badge bg-success">✅ 1000+ Trusted Users</span></li>
                            <li className="mt-2">🔐 Secure Transactions</li>
                            <li>📞 24/7 Live Support</li>
                            <li>🛡️ Encrypted User Data</li>
                            </ul>
                        </div>
                        </div>

                        <div className="text-center border-top border-secondary pt-3">
                        <small className="text-secondary small">© {new Date().getFullYear()} Lex4ure • All rights reserved.</small>
                        </div>
                    </div>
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
                            <h5 className="modal-title">Create An Account</h5>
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

                                <div className="mb-3">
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

                                <div className="form-check mb-5">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id="ageCheckbox"
                                        checked={is18Confirmed}
                                        onChange={(e) => setIs18Confirmed(e.target.checked)}
                                    />
                                    <label className="form-check-label" htmlFor="ageCheckbox">
                                        I confirm that I am 18 years or older
                                    </label>
                                </div>

                                <button type="submit" className="btn btn-brand w-100" disabled={registerProcessing || !is18Confirmed}>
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

            {/* Punter Application Modal */}
            <div className="modal fade" id="punterApplicationModal" tabIndex={-1} aria-labelledby="punterApplicationModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content bg-dark text-white rounded-4 shadow-lg border border-warning">
                    <div className="modal-header border-0">
                        <h5 className="modal-title" id="punterApplicationModalLabel">📝 Apply to Become a Punter</h5>
                        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body px-4">
                        <form>
                        <div className="row g-3">
                            <div className="col-md-6">
                            <label className="form-label">Full Name</label>
                            <input type="text" className="form-control bg-secondary text-white border-0" placeholder="e.g. John Steve" required />
                            </div>
                            <div className="col-md-6">
                            <label className="form-label">Preferred Username</label>
                            <input type="text" className="form-control bg-secondary text-white border-0" placeholder="e.g. betking001" required />
                            </div>
                            <div className="col-md-6">
                            <label className="form-label">Email Address</label>
                            <input type="email" className="form-control bg-secondary text-white border-0" placeholder="e.g. you@example.com" required />
                            </div>
                            <div className="col-md-6">
                            <label className="form-label">Have you used this email to register on Lex4Sure?</label>
                            <select className="form-select bg-secondary text-white border-0" required>
                                <option value="">-- Select --</option>
                                <option value="yes">Yes, it's my user email</option>
                                <option value="no">No, it's new</option>
                            </select>
                            </div>
                            <div className="col-md-12">
                            <label className="form-label">If yes, provide a different email to use for punter account (optional)</label>
                            <input type="email" className="form-control bg-secondary text-white border-0" placeholder="Alternative Email (Optional)" />
                            </div>

                            <div className="col-md-12">
                            <label className="form-label">Tell us briefly why you want to be a punter</label>
                            <textarea className="form-control bg-secondary text-white border-0" rows={3} placeholder="Your motivation or experience..." />
                            </div>

                            <div className="col-md-12 text-danger small fst-italic mt-2">
                            <strong>Note:</strong> Applying is "completely free", but if selected, you’ll need to subscribe to a Punter Bet Mode Plan to unlock premium tools and give your followers safer betting strategies, because we care about your followers too.
                            </div>
                        </div>

                        <div className="text-center mt-4">
                            <button type="submit" className="btn btn-warning px-4 py-2 rounded-pill shadow-sm">Submit Application</button>
                        </div>
                        </form>
                    </div>
                    </div>
                </div>
            </div>

        </InnerLayout>

    );
};

export default Home;
