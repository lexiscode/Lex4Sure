import { useEffect, useState, FormEventHandler } from 'react';
import InnerLayout from '../../Layouts/InnerLayout';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
import { toast } from 'react-toastify';
import '../../../css/Home.css';

const Home = ({ status, errors, registeredUsersCount, onlineUsersCount }: { status?: string, errors: Record<string, string[]>, registeredUsersCount: number, onlineUsersCount: number }) => {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);

    const { data, setData, post, processing, reset, data: registerData,
        setData: setRegisterData,
        post: registerPost,
        processing: registerProcessing,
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
        post(route('login'), {
            onSuccess: () => {
                window.location.href = route('user-dashboard.index');
            },
        });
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

    return (
        <InnerLayout>
            <Head title='Home' />
            <div className="container-fluid d-flex flex-column justify-content-center align-items-center text-center vh-100 p-4">
                <h1 className="mb-3 fw-bold display-4"><span className="brand-highlight">Lex4Sure</span> Odds</h1>
                <p className="lead mb-4">Helping bettors make smarter, safer betting decisions with guaranteed profit logic and insights.</p>

                <div className="mb-4">
                    <button className="btn btn-brand me-2" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
                    <button className="btn btn-outline-light" data-bs-toggle="modal" data-bs-target="#registerModal">Register</button>
                </div>

                <div className="d-flex flex-wrap justify-content-center gap-4 mb-5">
                    <div className="circle-box">
                        <div>{registeredUsersCount.toLocaleString()}</div>
                        <small>Registered</small>
                    </div>
                    <div className="circle-box">
                        <div>{onlineUsersCount.toLocaleString()}</div>
                        <small>Online Now</small>
                    </div>
                </div>

                <div className="testimonial-slide mb-4">
                    <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">
                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <p className="fst-italic">“Lexis4Sure helped me stop losing blindly. I finally understand how to hedge!”<br /><strong>- Adekunle M.</strong></p>
                            </div>
                            <div className="carousel-item">
                                <p className="fst-italic">“Brilliant calculator! I now know when odds guarantee a win.”<br /><strong>- Sarah E.</strong></p>
                            </div>
                            <div className="carousel-item">
                                <p className="fst-italic">“Within days of using Lex4Sure, I turned consistent losses into strategic profits.”<br /><strong>- Daniel O.</strong></p>
                            </div>
                            <div className="carousel-item">
                                <p className="fst-italic">“The interface is so clean and simple, but the math behind it is genius.”<br /><strong>- Ruth I.</strong></p>
                            </div>
                            <div className="carousel-item">
                                <p className="fst-italic">“I recommend this to every bettor who’s tired of guessing and losing.”<br /><strong>- Emeka T.</strong></p>
                            </div>
                            <div className="carousel-item">
                                <p className="fst-italic">“This app gave me my confidence back. I actually enjoy betting again.”<br /><strong>- Funmi A.</strong></p>
                            </div>
                            <div className="carousel-item">
                                <p className="fst-italic">“I love how Lex4Sure shows you the safest path. It's not luck anymore — it's logic.”<br /><strong>- Ifeanyi K.</strong></p>
                            </div>
                        </div>
                    </div>
                </div>

                <button className="btn btn-brand" data-bs-toggle="modal" data-bs-target="#videoModal">Watch Intro Video</button>

                {/* Beta Ribbon */}
                <div className="beta-ribbon">BETA</div>

                {/* Social Media Icons */}
                <div className="d-flex gap-3 justify-content-center py-4">
                <a href="https://twitter.com/" target="_blank" className="text-light fs-4"><i className="bi bi-twitter"></i></a>
                <a href="https://facebook.com/" target="_blank" className="text-light fs-4"><i className="bi bi-facebook"></i></a>
                <a href="https://instagram.com/" target="_blank" className="text-light fs-4"><i className="bi bi-instagram"></i></a>
                <a href="https://instagram.com/" target="_blank" className="text-light fs-4"><i className="bi bi-whatsapp"></i></a>
                </div>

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

                                <button type="submit" className="btn btn-brand w-100">Login</button>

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
