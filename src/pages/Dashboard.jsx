import React from 'react';
import { SummaryCards } from '../components/Dashboard/SummaryCards';
import { BalanceTrendChart } from '../components/Dashboard/BalanceTrendChart';
import { SpendingBreakdownChart } from '../components/Dashboard/SpendingBreakdownChart';

export const DashboardPage = () => {
  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2">Dashboard</h1>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400">Welcome back! Here's your financial overview.</p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
    </div>
  );
};
