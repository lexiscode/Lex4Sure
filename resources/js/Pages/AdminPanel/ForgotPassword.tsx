import React, { useEffect } from 'react';
import { useForm, Head, Link, usePage } from '@inertiajs/react';
import '../../../css/betCal.css';
import { ArrowLeft, Shield, Mail } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminForgotPassword = () => {
    const { data, setData, post, errors, processing } = useForm({
        email: '',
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
        post(route('admin.forgot-password.send'));
    };

    return (
        <>
            <Head title="Admin Forgot Password - Lex4Sure" />
            <div className="min-vh-100 d-flex align-items-center justify-content-center position-relative"
                 style={{
                     background: 'linear-gradient(135deg, var(--brand-dark) 0%, #1a1a1a 50%, var(--brand-purple) 100%)',
                     minHeight: '100vh'
                 }}>

                {/* Back to Login Button */}
                <Link
                    href={route('admin.login.index')}
                    className="position-absolute top-0 start-0 m-4 d-flex align-items-center text-decoration-none text-white hover-card"
                    style={{ zIndex: 10 }}
                >
                    <ArrowLeft className="me-2" size={24} />
                    <span>Back to Login</span>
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
                                        <h2 className="text-white mb-0 fw-bold">Password Recovery</h2>
                                    </div>
                                    <p className="text-white-50 mb-0">Reset your admin account password</p>
                                </div>

                                <div className="card-body p-4">

                                    {/* Icon and Description */}
                                    <div className="text-center mb-4">
                                        <Mail size={64} className="text-brand-yellow mb-3" />
                                        <h4 className="text-white mb-3">Forgot Your Password?</h4>
                                        <p className="text-white-50 mb-0">
                                            No problem. Just let us know your admin email address and we will email you a password reset link
                                            that will allow you to choose a new one.
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-4">
                                            <label className="form-label text-brand-yellow fw-semibold">
                                                <i className="bi bi-envelope me-2"></i>Admin Email Address
                                            </label>
                                            <input
                                                type="email"
                                                className={`form-control custom-input ${errors.email ? 'is-invalid' : ''}`}
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                placeholder="Enter your registered admin email"
                                                required
                                            />
                                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-brand w-100 fw-bold py-3 mb-3"
                                            disabled={processing}
                                        >
                                            {processing ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                                    Sending Reset Link...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-send me-2"></i>
                                                    Email Password Reset Link
                                                </>
                                            )}
                                        </button>

                                        <div className="text-center">
                                            <Link
                                                href={route('admin.login.index')}
                                                className="text-decoration-none text-brand-yellow"
                                            >
                                                <i className="bi bi-arrow-left me-1"></i>
                                                Back to Login
                                            </Link>
                                        </div>
                                    </form>
                                </div>

                                {/* Footer */}
                                <div className="card-footer bg-ash border-0 text-center py-3">
                                    <small className="text-white-50">
                                        <i className="bi bi-shield-lock me-1"></i>
                                        Secure password reset for administrators
                                    </small>
                                </div>
                            </div>

                            {/* Security Notice */}
                            <div className="text-center mt-4">
                                <div className="alert alert-info bg-transparent border-info text-info">
                                    <i className="bi bi-info-circle me-2"></i>
                                    <strong>Security Info:</strong> Password reset emails expire after 60 minutes for security.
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

export default AdminForgotPassword;