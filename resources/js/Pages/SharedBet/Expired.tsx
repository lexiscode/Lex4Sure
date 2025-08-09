import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AlertCircle } from 'lucide-react';


export default function Expired({ message }) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
            <Head title="Link Expired" />

            <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-lg w-full text-center animate-fadeIn">

                <div className="flex justify-center mb-6">
                    <div className="bg-purple-100 p-4 rounded-full">
                        <AlertCircle className="text-purple-600 w-10 h-10" />
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-2">{message}</h1>
                <p className="text-gray-600 mb-8">
                    This shared bet link has expired. Contact the punter to get a fresh link.
                </p>

                <Link
                    href="/user-dashboard"
                    className="inline-block px-6 py-3 bg-purple-600 text-dark text-lg font-medium rounded-lg shadow-md hover:bg-purple-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                    Go to Dashboard
                </Link>

                <p className="mt-6 text-sm text-gray-500">
                    Need help? <a href="/support" className="text-purple-600 hover:underline">Contact Support</a>
                </p>
            </div>

            {/* Simple animation */}
            <style>
                {`
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fadeIn {
                        animation: fadeIn 0.4s ease-out forwards;
                    }
                `}
            </style>
        </div>
    );
}
