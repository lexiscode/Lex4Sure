import React from 'react';
import RiskTooltip from './RiskTooltip';
import { RiskInputData } from '@/types';

interface Props {
  data: RiskInputData;
  setData: (field: keyof RiskInputData, value: number) => void;
}

const RiskInputPanel = ({ data, setData }: Props) => {
  return (
    <div className="card bg-dark border-light p-4">
      <div className="mb-3">
        <label className="form-label">
          Capital (₦) <RiskTooltip message="Total amount you are staking." />
        </label>
        <input type="number" className="form-control custom-input" value={data.capital} onChange={e => setData('capital', +e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">
          Low Odds <RiskTooltip message="Minimum odd you expect to play with." />
        </label>
        <input type="number" step="0.01" className="form-control custom-input" value={data.lowOdd} onChange={e => setData('lowOdd', +e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">
          High Odds <RiskTooltip message="Maximum odd you are considering." />
        </label>
        <input type="number" step="0.01" className="form-control custom-input" value={data.highOdd} onChange={e => setData('highOdd', +e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">
          Confidence (%) <RiskTooltip message="How confident you are about the bet's success." />
        </label>
        <input type="range" className="form-range" min="0" max="100" value={data.confidence} onChange={e => setData('confidence', +e.target.value)} />
        <small>{data.confidence}%</small>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Stop-Loss (%) <RiskTooltip message="Max % of your capital you are willing to risk." />
        </label>
        <input type="range" className="form-range" min="0" max="100" value={data.stopLoss} onChange={e => setData('stopLoss', +e.target.value)} />
        <small>{data.stopLoss}%</small>
      </div>
    </div>
  );
};

export default RiskInputPanel;
