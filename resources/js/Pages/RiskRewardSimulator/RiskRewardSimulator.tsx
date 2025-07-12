import React, { useState} from 'react';
import { Head, Link } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import RiskInputPanel from './RiskInputPanel';
import RiskChart from './RiskChart';
import RiskResultSummary from './RiskResultSummary';
import { RiskInputData } from '@/types';
import { calculateRiskProfile } from '@/Helpers/calculateRiskProfile';
import { suggestFeature } from '@/Helpers/suggestFeature';
import '../../../css/betCal.css';
import { LogOut } from 'lucide-react';
import CountdownTimer from '@/Components/CountdownTimer';

interface RiskRewardSimulatorProps {
    subscription_expiry?: string;
}

const RiskRewardSimulator = ({ subscription_expiry }: RiskRewardSimulatorProps) => {

    const [input, setInput] = useState<RiskInputData>({
        capital: 50000,
        lowOdd: 1.5,
        highOdd: 3.0,
        confidence: 70,
        stopLoss: 30,
    });

    const result = calculateRiskProfile(input);
    const suggested = suggestFeature(input);

    return (
        <InnerLayout>
            <Head title="Risk-Reward Simulator" />

            {subscription_expiry && <CountdownTimer expiryDate={subscription_expiry} />}

            <div className="position-absolute top-0 end-0 p-4 z-3">
                <button
                    onClick={() => post(route('logout'))}
                    className="btn btn-logout-icon d-flex align-items-center gap-2"
                    title="Logout"
                >
                    <LogOut size={20} strokeWidth={2.5} />
                    <span className="d-none d-md-inline">Logout</span>
                </button>
            </div>

            <div className="container py-5 text-white">
                <h1 className="text-center fw-bold mb-4 display-5">
                    Risk-Reward <span className="brand-highlight">Simulator</span>
                </h1>
                <p className="text-center lead mb-5">
                    Simulate your betting outcomes by adjusting odds, capital, confidence and stop-loss levels.
                </p>

                <div className="row gy-4">
                    <div className="col-md-6">
                        <RiskInputPanel data={input} setData={(field, value) => setInput(prev => ({ ...prev, [field]: value }))} />
                    </div>
                    <div className="col-md-6">
                        <RiskChart result={result} />
                        <RiskResultSummary input={input} result={result} />
                    </div>
                </div>
            </div>

            {suggested && (
                <div className="alert alert-warning mt-4 text-dark text-center">
                    🔍 Based on your simulation, you might want to try the{' '}
                    <strong>{suggested}</strong> strategy.{' '}
                    <Link href={route(`${suggested.toLowerCase()}.index`)} className="btn btn-sm btn-brand ms-2">
                        🔄 Try {suggested}
                    </Link>
                </div>
            )}
        </InnerLayout>
    );
};

export default RiskRewardSimulator;
