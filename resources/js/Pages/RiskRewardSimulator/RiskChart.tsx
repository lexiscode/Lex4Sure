import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LabelList } from 'recharts';
import { RiskCalculationResult } from '@/types';

const RiskChart = ({ result }: { result: RiskCalculationResult }) => {
  return (
    <div className="bg-dark p-4 rounded shadow-sm mb-4">
      <h5 className="text-center mb-3">Risk Distribution</h5>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={result.dataForChart}>
          <XAxis dataKey="label" stroke="#FAEB92" />
          <YAxis stroke="#FAEB92" />
          <Tooltip />
          <Bar dataKey="value" fill="#9929EA">
            <LabelList dataKey="value" position="top" fill="#fff" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RiskChart;
