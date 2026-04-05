import React from 'react';
import { InsightsPanel } from '../components/Insights/InsightsPanel';

export const InsightsPage = () => {
  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2">Insights</h1>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400">Understand your spending patterns and financial health.</p>
      </div>

      <InsightsPanel />
    </div>
  );
};
