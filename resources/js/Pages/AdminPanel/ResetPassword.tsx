import React, { useState, useEffect } from 'react';
import { useForm, Head, Link, usePage } from '@inertiajs/react';
import '../../../css/betCal.css';
import { ArrowLeft, Shield, Key } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Props {
    token: string;
    email: string;
}

const AdminResetPassword: React.FC<Props> = ({ token, email }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, errors, processing } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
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
        post(route('admin.reset-password.send'));
    };

    return (
        <>
            <Head title="Admin Reset Password - Lex4Sure" />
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
                                        <h2 className="text-white mb-0 fw-bold">Reset Password</h2>
                                    </div>
                                    <p className="text-white-50 mb-0">Create a new password for your admin account</p>
                                </div>

                                <div className="card-body p-4">

                                    {/* Icon and Description */}
                                    <div className="text-center mb-4">
                                        <Key size={64} className="text-brand-yellow mb-3" />
                                        <h4 className="text-white mb-3">Create New Password</h4>
                                        <p className="text-white-50 mb-0">
                                            Please enter a strong password for your admin account.
                                        </p>
                                        <div className="mt-2">
                                            <small className="text-brand-yellow">
                                                <i className="bi bi-envelope me-1"></i>
                                                {email}
                                            </small>
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-4">
                                            <label className="form-label text-brand-yellow fw-semibold">
                                                <i className="bi bi-key me-2"></i>New Password
                                            </label>
                                            <div className="input-group">
                                                <input
                                                    type={showPassword ? 'text' : 'password'}
                                                    className={`form-control custom-input ${errors.password ? 'is-invalid' : ''}`}
                                                    value={data.password}
                                                    onChange={(e) => setData('password', e.target.value)}
                                                    placeholder="Enter new password"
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
                                            <small className="text-white-50">
                                                Must be at least 8 characters long
                                            </small>
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label text-brand-yellow fw-semibold">
                                                <i className="bi bi-key me-2"></i>Confirm New Password
                                            </label>
                                            <div className="input-group">
                                                <input
                                                    type={showConfirmPassword ? 'text' : 'password'}
                                                    className={`form-control custom-input ${errors.password_confirmation ? 'is-invalid' : ''}`}
                                                    value={data.password_confirmation}
                                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                                    placeholder="Confirm new password"
                                                    required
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
                                            {errors.password_confirmation && <div className="invalid-feedback d-block">{errors.password_confirmation}</div>}
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-brand w-100 fw-bold py-3 mb-3"
                                            disabled={processing}
                                        >
                                            {processing ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                                    Resetting Password...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-check-circle me-2"></i>
                                                    Reset Password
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
                                        Your password will be encrypted and secured
                                    </small>
                                </div>
                            </div>

                            {/* Security Notice */}
                            <div className="text-center mt-4">
                                <div className="alert alert-warning bg-transparent border-warning text-warning">
                                    <i className="bi bi-exclamation-triangle me-2"></i>
                                    <strong>Security Notice:</strong> After resetting, all active admin sessions will be invalidated.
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

export default AdminResetPassword;