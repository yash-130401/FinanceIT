import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { getMonthlyBalances } from '../../utils/helpers';
import { formatCurrency } from '../../utils/helpers';

export const BalanceTrendChart = () => {
  const { transactions } = useApp();
  const data = getMonthlyBalances(transactions);

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Balance Trend</h2>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0 dark:#475569" />
            <XAxis dataKey="label" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                color: '#1e293b',
              }}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#14b8a6"
              strokeWidth={2}
              dot={{ fill: '#14b8a6', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-center text-slate-500 py-8">No data available</p>
      )}
    </div>
  );
};
