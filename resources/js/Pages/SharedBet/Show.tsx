import React from 'react';
import { Head } from '@inertiajs/react';
import InnerLayout from '@/Layouts/InnerLayout';
import DualProfitShared from './DualProfitModeShared/DualProfitMode';
import SafeModeShared from './SafeModeShared/SafeMode';

interface SharedBetProps {
  sharedBet: {
    uuid: string;
    bet_mode: string;
    settings: any;
    punter: { id: number; username: string };
    expires_at: string;
  };
  result?: any;
}

const SharedBetShow: React.FC<SharedBetProps> = ({ sharedBet, result }) => {
  return (
    <InnerLayout>

      <Head title={`Shared Bet — ${sharedBet.punter.username}`} />

      <div className="container py-3">

        <p className="text-muted">This link expires: {new Date(sharedBet.expires_at).toLocaleString()}</p>

        {/* Choose component by mode */}
        {sharedBet.bet_mode === 'dual_profit_mode' && (
          <DualProfitShared sharedBet={sharedBet} initialResult={result} />
        )}

        {sharedBet.bet_mode === 'safe_mode' && (
          <SafeModeShared sharedBet={sharedBet} initialResult={result} />
        )}
      </div>

    </InnerLayout>
  );
};

export default SharedBetShow;
