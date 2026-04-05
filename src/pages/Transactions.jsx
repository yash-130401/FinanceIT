import React from 'react';
import { TransactionFilters } from '../components/Transactions/TransactionFilters';
import { TransactionList } from '../components/Transactions/TransactionList';

export const TransactionsPage = () => {
  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2">Transactions</h1>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400">View and manage your transactions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
        <div className="md:col-span-1">
          <TransactionFilters />
        </div>
        <div className="md:col-span-3">
          <TransactionList />
        </div>
      </div>
    </div>
  );
};
