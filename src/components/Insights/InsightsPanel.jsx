import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { computeInsights, formatCurrency, formatMonthYear } from '../../utils/helpers';
import { categoryColors } from '../../data/mockData';
import { InsightCard } from './InsightCard';

export const InsightsPanel = () => {
  const { transactions } = useApp();
  const insights = computeInsights(transactions);

  // Prepare data for month comparison chart
  const monthlyData = Object.entries(insights.monthlyExpenses)
    .sort()
    .slice(-6)
    .map(([month, amount]) => ({
      month: formatMonthYear(new Date(month + '-01')),
      expenses: amount,
    }));

  const monthlyIncome = {};
  transactions
    .filter((tx) => tx.type === 'income')
    .forEach((tx) => {
      const monthKey = tx.date.substring(0, 7);
      monthlyIncome[monthKey] = (monthlyIncome[monthKey] || 0) + tx.amount;
    });

  const combinedChartData = Object.keys({ ...insights.monthlyExpenses, ...monthlyIncome })
    .sort()
    .slice(-6)
    .map((month) => ({
      month: formatMonthYear(new Date(month + '-01')),
      expenses: insights.monthlyExpenses[month] || 0,
      income: monthlyIncome[month] || 0,
    }));

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Key Insights Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        <InsightCard
          title="Top Spending Category"
          value={insights.topCategoryName}
          icon={TrendingDown}
          color="bg-red-600"
        />
        <InsightCard
          title="Top Category Amount"
          value={formatCurrency(insights.topCategoryAmount)}
          icon={Target}
          color="bg-orange-600"
        />
        <InsightCard
          title="Largest Expense"
          value={
            insights.largestExpense
              ? formatCurrency(insights.largestExpense.amount)
              : 'N/A'
          }
          icon={TrendingDown}
          color="bg-purple-600"
        />
      </div>

      {/* Income vs Expenses Comparison */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
          Income vs Expenses (Last 6 Months)
        </h2>
        {combinedChartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={combinedChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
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
              <Legend />
              <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="expenses" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-slate-500 py-8">No data available</p>
        )}
      </div>

      {/* Category Breakdown */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
          Spending by Category
        </h2>
        <div className="space-y-3">
          {Object.entries(insights.expensesByCategory)
            .sort((a, b) => b[1] - a[1])
            .map(([category, amount]) => {
              const percentage =
                insights.totalExpenses > 0
                  ? ((amount / insights.totalExpenses) * 100).toFixed(1)
                  : 0;

              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: categoryColors[category],
                        }}
                      />
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {category}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {formatCurrency(amount)} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: categoryColors[category],
                      }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Monthly Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
        <div className="card">
          <h3 className="text-base md:text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Month-over-Month Change
          </h3>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-4">
            Expenses comparison between current and previous month
          </p>
          <div
            className={`text-2xl md:text-3xl font-bold ${
              insights.monthOverMonthChange < 0
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            {insights.monthOverMonthChange < 0 ? '↓' : '↑'}
            {formatCurrency(Math.abs(insights.monthOverMonthChange))}
          </div>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-2">
            {insights.monthOverMonthChange < 0
              ? 'You spent less than last month!'
              : 'You spent more than last month'}
          </p>
        </div>

        <div className="card">
          <h3 className="text-base md:text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Budget Health
          </h3>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-4">
            Income to expense ratio
          </p>
          <div className="text-2xl md:text-3xl font-bold text-blue-600">
            {(
              (insights.totalIncome / Math.max(insights.totalExpenses, 1)) * 100
            ).toFixed(0)}
            %
          </div>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-2">
            {insights.totalIncome > insights.totalExpenses
              ? 'Positive cash flow!'
              : 'Review your spending'}
          </p>
        </div>
      </div>
    </div>
  );
};
