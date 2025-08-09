import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AlertCircle } from 'lucide-react';
import '../../../css/betCal.css';

export default function Expired({ message }) {
    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100 bg-brand-dark">
            <Head title="Link Expired" />

            <div className="card shadow-lg border-0 rounded-4 p-4 text-center" style={{ maxWidth: '500px', backgroundColor: '#1b1833' }}>
                <div className="mb-4">
                    <div className="mx-auto d-flex align-items-center justify-content-center rounded-circle border border-brand-yellow" style={{ width: '80px', height: '80px' }}>
                        <AlertCircle size={40} className="text-brand-yellow" />
                    </div>
                </div>

                <h1 className="fw-bold text-white">{message}</h1>
                <p className="text-white mt-3">
                    This shared bet link has expired. Please contact the punter for a new one.
                </p>

                <Link
                    href="/user-dashboard"
                    className="btn btn-lg mt-4 px-4 py-2 fw-semibold"
                    style={{
                        background: 'linear-gradient(90deg, var(--brand-purple), var(--brand-pink))',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                    }}
                >
                    Go to Dashboard
                </Link>

                <div className="mt-4">
                    <small className="text-white">
                        Need help?{' '}
                        <a href="/support" className="text-brand-yellow fw-bold text-decoration-none">
                            Contact Support
                        </a>
                    </small>
                </div>
            </div>
        </div>
    );
}
