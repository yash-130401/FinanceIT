import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { computeInsights } from '../../utils/helpers';
import { formatCurrency } from '../../utils/helpers';

export const SummaryCards = () => {
  const { transactions } = useApp();
  const insights = computeInsights(transactions);

  const cards = [
    {
      label: 'Total Balance',
      value: insights.totalBalance,
      icon: Wallet,
      color: 'bg-blue-600',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Total Income',
      value: insights.totalIncome,
      icon: TrendingUp,
      color: 'bg-green-600',
      iconColor: 'text-green-600',
    },
    {
      label: 'Total Expenses',
      value: insights.totalExpenses,
      icon: TrendingDown,
      color: 'bg-red-600',
      iconColor: 'text-red-600',
    },
    {
      label: 'Savings Rate',
      value: `${insights.savingsRate}%`,
      icon: Wallet,
      color: 'bg-purple-600',
      iconColor: 'text-purple-600',
      isPercentage: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="card">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-400">
                  {card.label}
                </p>
                <p className="mt-2 text-xl md:text-2xl font-bold text-slate-900 dark:text-white truncate">
                  {card.isPercentage ? card.value : formatCurrency(card.value)}
                </p>
              </div>
              <div className={`p-2 md:p-3 rounded-lg flex-shrink-0 ${card.color}`}>
                <Icon size={20} className="text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
