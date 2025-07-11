import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import '../../../css/betCal.css';

const ResetPassword = ({ token, email }: { token: string; email: string }) => {
    const { data, setData, post, errors, processing } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('password.update'));
    };

    return (
        <>
            <Head title="Reset Password" />
            <div className="container py-5 d-flex justify-content-center align-items-center min-vh-100">
                <div className="col-md-6 col-lg-5 p-4 bg-dark rounded-4 shadow-lg border border-pink">
                    <h1 className="text-center mb-4 gradient-header">Reset Password</h1>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label text-white">Email Address</label>
                            <input
                                type="email"
                                className={`form-control custom-input ${errors.email ? 'is-invalid' : ''}`}
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                readOnly
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label text-white">New Password</label>
                            <input
                                type="password"
                                className={`form-control custom-input ${errors.password ? 'is-invalid' : ''}`}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="Enter new password"
                            />
                            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                        </div>

                        <div className="mb-4">
                            <label className="form-label text-white">Confirm Password</label>
                            <input
                                type="password"
                                className={`form-control custom-input ${errors.password_confirmation ? 'is-invalid' : ''}`}
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                placeholder="Repeat new password"
                            />
                            {errors.password_confirmation && (
                                <div className="invalid-feedback">{errors.password_confirmation}</div>
                            )}
                        </div>

                        <button type="submit" className="btn btn-brand w-100 fw-bold py-2" disabled={processing}>
                            {processing ? 'Resetting...' : 'Reset Password'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ResetPassword;
