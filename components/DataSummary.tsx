
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { PatientData } from '../types';
import { OUTCOME_MAP } from '../constants';

interface DataSummaryProps {
  data: PatientData[];
}

const DataSummary: React.FC<DataSummaryProps> = ({ data }) => {
  const chartData = useMemo(() => {
    const counts = data.reduce((acc, curr) => {
      const outcome = curr.OUTCOME;
      acc[outcome] = (acc[outcome] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return [
      { 
        name: '결과 분포', 
        '귀가 (A)': counts['A'] || 0, 
        '일반 병동 (S)': counts['S'] || 0, 
        '집중 치료실 (I)': counts['I'] || 0 
      }
    ];
  }, [data]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-gray-700 p-4 rounded-lg">
              <p className="text-sm text-gray-400">총 환자 수</p>
              <p className="text-2xl font-bold text-white">{data.length}</p>
          </div>
          <div className={`bg-green-500/10 p-4 rounded-lg`}>
              <p className="text-sm text-green-400">{OUTCOME_MAP['A'].label}</p>
              <p className="text-2xl font-bold text-white">{chartData[0]['귀가 (A)']}</p>
          </div>
          <div className={`bg-yellow-500/10 p-4 rounded-lg`}>
              <p className="text-sm text-yellow-400">{OUTCOME_MAP['S'].label}</p>
              <p className="text-2xl font-bold text-white">{chartData[0]['일반 병동 (S)']}</p>
          </div>
          <div className={`bg-red-500/10 p-4 rounded-lg`}>
              <p className="text-sm text-red-400">{OUTCOME_MAP['I'].label}</p>
              <p className="text-2xl font-bold text-white">{chartData[0]['집중 치료실 (I)']}</p>
          </div>
      </div>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis type="number" stroke="#9ca3af" />
            <YAxis type="category" dataKey="name" stroke="#9ca3af" width={80} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(31, 41, 55, 0.8)',
                borderColor: '#4b5563',
                color: '#e5e7eb'
              }}
            />
            <Legend wrapperStyle={{ color: '#d1d5db' }}/>
            <Bar dataKey="귀가 (A)" stackId="a" fill="#34d399" />
            <Bar dataKey="일반 병동 (S)" stackId="a" fill="#fbbf24" />
            <Bar dataKey="집중 치료실 (I)" stackId="a" fill="#f87171" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DataSummary;
