import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import '../../../css/betCal.css';
import { ArrowLeft } from 'lucide-react';

const ForgotPassword = () => {
    const { data, setData, post, errors, processing } = useForm({
        email: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <>
            <Head title="Forgot Password" />
            <div className="container py-5 d-flex justify-content-center align-items-center min-vh-100">
                <div className="col-md-6 col-lg-5 p-4 bg-dark rounded-4 shadow-lg border border-pink">

                    {/* Back Icon using Lucide */}
                    <Link
                        href={route('home')}
                        className="position-absolute top-0 start-0 m-3 d-flex align-items-center text-warning-emphasis text-decoration-none"
                        style={{ fontSize: '1rem' }}
                    >
                        <ArrowLeft className="me-2" size={40} />
                        <span>Back</span>
                    </Link>

                    <h1 className="text-center mb-4 gradient-header">Forgot Password</h1>
                    <p className="text-white-50 text-center mb-4">Enter your registered email address and we'll send you a reset link.</p>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="form-label text-white">Email Address</label>
                            <input
                                type="email"
                                className={`form-control custom-input ${errors.email ? 'is-invalid' : ''}`}
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="Enter your email"
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>

                        <button type="submit" className="btn btn-brand w-100 fw-bold py-2" disabled={processing}>
                            {processing ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ForgotPassword;
