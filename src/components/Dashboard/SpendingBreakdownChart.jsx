import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { computeInsights } from '../../utils/helpers';
import { categoryColors } from '../../data/mockData';
import { formatCurrency } from '../../utils/helpers';

export const SpendingBreakdownChart = () => {
  const { transactions } = useApp();
  const insights = computeInsights(transactions);

  const data = Object.entries(insights.expensesByCategory)
    .map(([category, amount]) => ({
      name: category,
      value: amount,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Spending Breakdown</h2>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={categoryColors[entry.name] || '#8884d8'} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                color: '#1e293b',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-center text-slate-500 py-8">No expense data available</p>
      )}
    </div>
  );
};
