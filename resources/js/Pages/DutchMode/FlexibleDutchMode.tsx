import React, { useRef, useState } from 'react';
import { useForm, Head } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import '../../../css/betCal.css';
import CountdownTimer from '@/Components/CountdownTimer';
import { Link } from '@inertiajs/react';
import { Tooltip } from 'bootstrap';
import { toPng } from 'html-to-image';
import { validateDutchField } from '@/Helpers/formValidators';
import DutchModeFields from '@/Components/DutchModeFields';
import FlexibleDutchResultBreakdown from '@/Components/FlexibleDutchResultBreakdown';
import { DutchModeResults } from '@/types';
import SocialIcons from '@/Components/SocialIcons';
import TopRightMenus from '@/Components/TopRightMenus';
import ModesButton from '@/Components/ModesButton';

interface FlexibleDutchModeProps {
    results?: DutchModeResults;
    subscription_expiry?: string;
}

const FlexibleDutchMode = ({ results, subscription_expiry }: FlexibleDutchModeProps) => {
    const shareRef = useRef<HTMLDivElement>(null);

    const { data, setData, post, errors } = useForm({
        capital: '',
        odds: [''],
    });

    const [localErrors, setLocalErrors] = useState<{ capital?: string; odds?: string[] }>({ odds: [] });
    const validate = (field: 'capital' | 'odds', value: string, index?: number) => {
        validateDutchField(field, value, setLocalErrors, index);
    };

    const handleAddOdd = () => {
        setData('odds', [...data.odds, '']);
    };

    const handleRemoveOdd = (index: number) => {
        const updatedOdds = [...data.odds];
        updatedOdds.splice(index, 1);
        setData('odds', updatedOdds);

        const updatedErrors = [...(localErrors.odds || [])];
        updatedErrors.splice(index, 1);
        setLocalErrors(prev => ({ ...prev, odds: updatedErrors }));
    };

    const handleOddChange = (index: number, value: string) => {
        const updatedOdds = [...data.odds];
        updatedOdds[index] = value;
        setData('odds', updatedOdds);
        validate('odds', value, index);
    };

    const isValid = data.capital && data.odds.every((odd) => parseFloat(odd) > 1);

    const stakeRefs = useRef<(HTMLDivElement | null)[]>([]);
    const showTooltip = (ref: HTMLDivElement | null, message: string) => {
        if (!ref) return;
        const tooltip = new Tooltip(ref, {
            title: message,
            placement: 'top',
            trigger: 'manual',
        });
        tooltip.show();
        setTimeout(() => {
            tooltip.hide();
            tooltip.dispose();
        }, 1000);
    };
    const copyToClipboard = (amount: number, index: number) => {
        navigator.clipboard.writeText(amount.toString()).then(() => {
            showTooltip(stakeRefs.current[index], 'Copied!');
        });
    };

    const handleShare = async () => {
        if (!shareRef.current) return;
        try {
            const dataUrl = await toPng(shareRef.current);
            const link = document.createElement('a');
            link.download = `lex4sure-flexible-mode-${Date.now()}.png`;
            link.href = dataUrl;
            link.click();
        } catch (error) {
            console.error('Error generating image', error);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('flexible-dutch-mode.calculate'), { preserveScroll: true });
    };

    return (
        <InnerLayout>
            <Head title="Flexible Dutching Mode" />

            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                <TopRightMenus />
            </div>

            <div className="container py-5 bet-calculator">
                <h1 className="mb-3 fw-bold display-4 text-center"><span className="brand-highlight">Lex4ure</span> Odds</h1>
                <h5 className="text-center mb-5">(Capital-Retention Dutch Mode)</h5>

                <div className="d-flex justify-content-center">
                    <form onSubmit={handleSubmit} className="shadow-sm p-4 result-box" style={{ maxWidth: '900px', width: '100%' }}>
                        <DutchModeFields
                            data={data}
                            setData={setData}
                            errors={errors}
                            localErrors={localErrors}
                            validate={validate}
                            handleAddOdd={handleAddOdd}
                            handleRemoveOdd={handleRemoveOdd}
                            handleOddChange={handleOddChange}
                        />
                        <div className="d-flex justify-content-center mt-4">
                            <button type="submit" disabled={!isValid} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                                Calculate
                            </button>
                        </div>
                    </form>
                </div>

                {results?.reason && (
                    <div className={`alert mt-4 shadow-sm text-center ${results.guaranteed ? 'alert-success' : 'alert-warning'}`}>
                        {results.reason}
                    </div>
                )}

                {results?.stakes && (
                    <div className="mt-4 text-center">
                        <h4 className="text-success mb-4">📊 Result Breakdown 📊</h4>

                        <FlexibleDutchResultBreakdown
                            results={results}
                            shareRef={shareRef}
                            stakeRefs={stakeRefs}
                            handleShare={handleShare}
                            copyToClipboard={copyToClipboard}
                        />
                    </div>
                )}

                <ModesButton />

                <div className="d-flex gap-3 justify-content-center">
                    <SocialIcons />
                </div>
            </div>
        </InnerLayout>
    );
};

export default FlexibleDutchMode;
