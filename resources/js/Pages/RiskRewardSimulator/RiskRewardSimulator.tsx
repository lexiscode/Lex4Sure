import React, { useState, useRef} from 'react';
import { Head, Link } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import RiskInputPanel from './RiskInputPanel';
import RiskChart from './RiskChart';
import RiskResultSummary from './RiskResultSummary';
import { RiskInputData } from '@/types';
import { calculateRiskProfile } from '@/Helpers/calculateRiskProfile';
import { suggestFeature } from '@/Helpers/suggestFeature';
import '../../../css/betCal.css';
import { User } from 'lucide-react';
import CountdownTimer from '@/Components/CountdownTimer';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import SocialIcons from '@/Components/SocialIcons';

interface RiskRewardSimulatorProps {
    subscription_expiry?: string;
}

const RiskRewardSimulator = ({ subscription_expiry }: RiskRewardSimulatorProps) => {
    const exportRef = useRef<HTMLDivElement>(null);

    const [input, setInput] = useState<RiskInputData>({
        capital: 50000,
        lowOdd: 1.48,
        highOdd: 3.33,
        confidence: 50,
        stopLoss: 30,
    });

    const result = calculateRiskProfile(input);
    const suggested = suggestFeature(input);

    const handleExportAsImage = async () => {
    if (exportRef.current) {
        const canvas = await html2canvas(exportRef.current);
        const link = document.createElement('a');
        link.download = 'risk-simulation-result.png';
        link.href = canvas.toDataURL();
        link.click();
    }
    };

    const handleExportAsPDF = async () => {
    if (exportRef.current) {
        const canvas = await html2canvas(exportRef.current);
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height],
        });

        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save('risk-simulation-result.pdf');
    }
    };

    return (
        <InnerLayout>
            <Head title="Risk-Reward Simulator" />

            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="position-absolute top-0 end-0 p-4 z-3 d-flex align-items-center gap-3 flex-wrap">
                {/* 💸 Cashout Helper Button */}
                <Link
                    href={route('cashout.index')}
                    className="btn btn-outline-warning d-flex align-items-center gap-2 px-3 py-2"
                    title="Cashout Helper"
                >
                    💸
                    <span className="d-none d-md-inline">Cashout Helper</span>
                </Link>

                {/* Profile Button */}
                <Link
                    href={route('user-dashboard.index')}
                    className="btn btn-outline-info d-flex align-items-center gap-2"
                    title="View/Edit Profile"
                >
                    <User size={20} strokeWidth={2.5} />
                    <span className="d-none d-md-inline">Profile</span>
                </Link>
            </div>

            <div className="container py-5 text-white">
                <h1 className="text-center fw-bold mb-4 display-5">
                    Risk-Reward <span className="brand-highlight">Simulator</span>
                </h1>
                <p className="text-center lead mb-5">
                    Simulate your betting outcomes by adjusting odds, capital, confidence and stop-loss levels.
                </p>

                {suggested ? (
                    <div className="alert alert-warning mt-4 text-dark text-center">
                        🔍 Based on your simulation, you might want to try the{' '}
                        <strong>{suggested}</strong> strategy.{' '}
                        <Link href={route(`${suggested.toLowerCase()}.index`)} className="btn btn-sm btn-brand ms-2">
                            🔄 Try {suggested}
                        </Link>
                    </div>
                ) : (
                    <div className="alert alert-info mt-4 text-dark text-center">
                        ⚠️ No clear strategy recommendation based on this simulation. Try adjusting your inputs.
                    </div>
                )}

                <div className="row gy-4">
                    <div className="col-md-6">
                        <RiskInputPanel data={input} setData={(field, value) => setInput(prev => ({ ...prev, [field]: value }))} />
                    </div>
                    <div ref={exportRef} className="col-md-6">
                        <RiskChart result={result} />
                        <RiskResultSummary input={input} result={result} />
                    </div>
                </div>
            </div>

            <div className="text-center mb-4">
                <button onClick={handleExportAsImage} className="btn btn-outline-light me-2">
                    🖼 Export as Image
                </button>
                <button onClick={handleExportAsPDF} className="btn btn-brand">
                    📄 Export as PDF
                </button>
            </div>

            {/* Social Media Icons */}
            <div className="d-flex gap-3 justify-content-center py-4">
                <SocialIcons />
            </div>


        </InnerLayout>
    );
};

export default RiskRewardSimulator;
