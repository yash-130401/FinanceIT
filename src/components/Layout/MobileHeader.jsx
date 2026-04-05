import React from 'react';
import { Menu, X, Shield } from 'lucide-react';

export const MobileHeader = ({ isOpen, setIsOpen }) => {
  return (
    <div className="md:hidden fixed top-0 left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-40">
      <div className="flex items-center justify-between px-4 py-4">
        {/* App Name/Logo */}
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-teal-500 rounded-lg">
            <Shield size={20} className="text-white" />
          </div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">FinanceIT</h1>
        </div>

        {/* Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </div>
  );
};
