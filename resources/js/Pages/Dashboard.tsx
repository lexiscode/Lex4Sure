import React from 'react';
import InnerLayout from '../Layouts/InnerLayout';
import { Head} from '@inertiajs/react';

const Welcome = () => {
    return (
        <InnerLayout>
            <Head title='Dashboard' />
            <div className="container-fluid py-5 px-3 px-md-5 position-absolute position-xl-relative transition-all rounded-4" style={{ maxHeight: '100vh' }}>
                <div className="mb-5">
                    <div className="d-flex justify-content-between align-items-center mb-4 w-100">
                        <h1 className="display-4 text-center w-100 mb-4">Welcome to Lex4Sure!</h1>
                    </div>
                </div>
            </div>
        </InnerLayout>

    );
};

export default Welcome;
