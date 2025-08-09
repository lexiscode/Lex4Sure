import React, { useEffect, useState } from 'react';
import { useForm, Head, usePage } from '@inertiajs/react';
import InnerLayout from '../../../Layouts/InnerLayout';
import '../../../../css/betCal.css';
import SafeFormFields from './SafeFormFields';
import StopLossResultBreakdown from '@/Components/StopLossResultBreakdown';
import { validateTwoOddsField} from '@/Helpers/formValidators';
import { formatCurrency } from '@/Helpers/currency';
import { toast } from 'react-toastify';
import SocialIcons from '@/Components/SocialIcons';


interface Props {
    sharedBet: any;
    initialResult?: any;
}

const SafeMode = ({ sharedBet, initialResult }: Props) => {
    const [localErrors, setLocalErrors] = React.useState<Partial<typeof data>>({});

    const { data, setData, post, errors } = useForm({
        capital: sharedBet.settings.capital ?? '',
        low_odd: sharedBet.settings.low_odd ?? '',
        high_odd: sharedBet.settings.high_odd ?? '',
        expected_to_win: sharedBet.settings.expected_to_win ?? '',
        max_stop_loss: sharedBet.settings.max_stop_loss ?? '',
    });

    const originalOdds = {
        low: sharedBet.settings.low_odd,
        high: sharedBet.settings.high_odd
    };

    const [result, setResult] = useState<any | null>(initialResult || null);

    const validate = (field: string, value: string) => {
        validateTwoOddsField(field as 'capital' | 'low_odd' | 'high_odd', value, setLocalErrors);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('shared-bets.calculate', { uuid: sharedBet.uuid }), {
            preserveScroll: true,
            onSuccess: (page) => {
                setResult(page.props.result);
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
            <Head title='Dual-Profit Mode' />

            <div className="container bet-calculator">
                <h1 className="mb-3 fw-bold display-4 text-center"><span className="brand-highlight">Lex4ure</span> Modes</h1>
                <h5>Safe Mode — Shared by @{sharedBet.punter.username}</h5>
                <p className="text-danger">This link will expire at: <b>{new Date(sharedBet.expires_at).toLocaleString()}</b></p>

                {/* Display punter's locked settings */}
                <div className="mb-3">
                    <label className="form-label">Punter's Odds (locked)</label>
                    <div className="d-flex gap-2">
                        <input type="text" className="form-control" value={sharedBet.settings.low_odd} disabled />
                        <input type="text" className="form-control" value={sharedBet.settings.high_odd} disabled />
                    </div>
                </div>

                {/* This component handles the form fields section*/}
                <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box">

                    <div className="d-flex justify-content-center mb-3">
                        <button
                            type="button"
                            className="btn btn-link p-0 text-info fs-4"
                            data-bs-toggle="modal"
                            data-bs-target="#safeInfoModal"
                            title="What is Safe Mode?"
                        >
                            <i className="bi bi-info-circle-fill"></i>
                        </button>
                    </div>

                    <SafeFormFields
                        data={data}
                        setData={setData}
                        errors={errors}
                        localErrors={localErrors}
                        validate={validate}
                        originalOdds={originalOdds}
                    />

                    <div className="d-flex justify-content-center mt-4">
                        <button type="submit" className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                            Calculate
                        </button>
                    </div>
                </form>

                {/* This component handles the profit breakdown section*/}
                {result && (
                    <div className="mt-5">
                        <h4 className="text-center text-success mb-4">🔥Guaranteed Profit Breakdown🔥</h4>
                        <StopLossResultBreakdown results={result} formatCurrency={formatCurrency} />
                    </div>
                )}

                {/* Social Media Icons */}
                <div className="d-flex mt-5 mb-3 gap-3 justify-content-center">
                    <SocialIcons />
                </div>

            </div>

            {/* Info Guide Modal */}
            <div
                className="modal fade"
                id="safeInfoModal"
                tabIndex={-1}
                aria-labelledby="safeInfoModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content bg-dark text-white border-secondary">
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold" id="safeInfoModalLabel">Subscribers Custom Modification</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p>
                                You can view/edit the punter's capital/odds to your custom needs, especially when there's slight change in odds, not the punter’s original prediction.
                            </p>
                            <p className="text-danger">Note: Odds must be within ±0.3 of the punter's odds</p>
                        </div>
                    </div>
                </div>
            </div>

        </InnerLayout>

    );
};

export default SafeMode;
