import React, { useState, useEffect } from 'react';
import { useForm, Head, Link, usePage } from '@inertiajs/react';
import '../../../css/betCal.css';
import { ArrowLeft, Shield, Users, BarChart, Lock } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminLogin = () => {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, errors, processing } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    // Toast notifications
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.login'));
    };

    return (
        <>
            <Head title="Admin Login - Lex4Sure" />
            <div className="min-vh-100 d-flex align-items-center justify-content-center position-relative"
                 style={{
                     background: 'linear-gradient(135deg, var(--brand-dark) 0%, #1a1a1a 50%, var(--brand-purple) 100%)',
                     minHeight: '100vh'
                 }}>

                {/* Back to Home Button */}
                <Link
                    href={route('home')}
                    className="position-absolute top-0 start-0 m-4 d-flex align-items-center text-decoration-none text-white hover-card"
                    style={{ zIndex: 10 }}
                >
                    <ArrowLeft className="me-2" size={24} />
                    <span>Back to Home</span>
                </Link>

                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6 col-lg-5">
                            <div className="card bg-dark border-0 shadow-lg rounded-4 overflow-hidden">

                                {/* Header Section */}
                                <div className="card-header bg-gradient text-center py-4 border-0"
                                     style={{ background: 'linear-gradient(90deg, var(--brand-purple), var(--brand-pink))' }}>
                                    <div className="d-flex justify-content-center align-items-center mb-3">
                                        <Shield size={40} className="text-white me-2" />
                                        <h2 className="text-white mb-0 fw-bold">Admin Portal</h2>
                                    </div>
                                    <p className="text-white-50 mb-0">Secure access to Lex4Sure administration</p>
                                </div>

                                <div className="card-body p-4">

                                    {/* Admin Features Icons */}
                                    <div className="row text-center mb-4">
                                        <div className="col-4">
                                            <div className="text-center">
                                                <Users size={24} className="text-brand-yellow mb-2" />
                                                <small className="text-white-50 d-block">User Management</small>
                                            </div>
                                        </div>
                                        <div className="col-4">
                                            <div className="text-center">
                                                <BarChart size={24} className="text-brand-pink mb-2" />
                                                <small className="text-white-50 d-block">Analytics</small>
                                            </div>
                                        </div>
                                        <div className="col-4">
                                            <div className="text-center">
                                                <Lock size={24} className="text-brand-purple mb-2" />
                                                <small className="text-white-50 d-block">Security</small>
                                            </div>
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-4">
                                            <label className="form-label text-brand-yellow fw-semibold">
                                                <i className="bi bi-envelope me-2"></i>Admin Email
                                            </label>
                                            <input
                                                type="email"
                                                className={`form-control custom-input ${errors.email ? 'is-invalid' : ''}`}
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                placeholder="Enter your admin email"
                                                required
                                            />
                                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label text-brand-yellow fw-semibold">
                                                <i className="bi bi-key me-2"></i>Password
                                            </label>
                                            <div className="input-group">
                                                <input
                                                    type={showPassword ? 'text' : 'password'}
                                                    className={`form-control custom-input ${errors.password ? 'is-invalid' : ''}`}
                                                    value={data.password}
                                                    onChange={(e) => setData('password', e.target.value)}
                                                    placeholder="Enter your password"
                                                    required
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
                                            {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                                        </div>

                                        <div className="mb-4">
                                            <div className="form-check">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id="remember"
                                                    checked={data.remember}
                                                    onChange={(e) => setData('remember', e.target.checked as any)}
                                                />
                                                <label className="form-check-label text-white-50" htmlFor="remember">
                                                    Remember me for 30 days
                                                </label>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-brand w-100 fw-bold py-3 mb-3"
                                            disabled={processing}
                                        >
                                            {processing ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                                    Authenticating...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-shield-check me-2"></i>
                                                    Access Admin Portal
                                                </>
                                            )}
                                        </button>

                                        <div className="text-center">
                                            <Link
                                                href={route('admin.forgot-password')}
                                                className="text-decoration-none text-brand-yellow"
                                            >
                                                <i className="bi bi-key me-1"></i>
                                                Forgot your admin password?
                                            </Link>
                                        </div>
                                    </form>
                                </div>

                                {/* Footer */}
                                <div className="card-footer bg-ash border-0 text-center py-3">
                                    <small className="text-white-50">
                                        <i className="bi bi-shield-lock me-1"></i>
                                        Protected by enterprise-grade security
                                    </small>
                                </div>
                            </div>

                            {/* Security Notice */}
                            <div className="text-center mt-4">
                                <div className="alert alert-warning bg-transparent border-warning text-warning">
                                    <i className="bi bi-exclamation-triangle me-2"></i>
                                    <strong>Security Notice:</strong> Admin access is monitored and logged for security purposes.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Container */}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={true}
                newestOnTop
                closeOnClick
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
        </>
    );
};

export default AdminLogin;