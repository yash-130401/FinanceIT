import React from 'react';
import { Wallet } from 'lucide-react';

export const Header = () => {
  return (
    <header className="border-b border-slate-800 dark:border-slate-800 bg-slate-900 dark:bg-slate-900">
      <div className="px-4 md:px-6 py-3 md:py-4 flex items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500 rounded-lg">
            <Wallet size={20} className="text-white" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white dark:text-white">Finance Dashboard</h1>
        </div>
      </div>
    </header>
  );
};
