import React from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Healthcare'];

export const TransactionFilters = () => {
  const { filters, updateFilters } = useApp();

  return (
    <div className="card space-y-4">
      <h3 className="font-semibold text-slate-900 dark:text-white">Filters</h3>

      {/* Search */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Search
        </label>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search by description or category..."
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Type
        </label>
        <select
          value={filters.type}
          onChange={(e) => updateFilters({ type: e.target.value })}
          className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Categories
        </label>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <label
              key={category}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.category.includes(category)}
                onChange={(e) => {
                  if (e.target.checked) {
                    updateFilters({
                      category: [...filters.category, category],
                    });
                  } else {
                    updateFilters({
                      category: filters.category.filter((c) => c !== category),
                    });
                  }
                }}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-slate-700 dark:text-slate-300">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      {(filters.search || filters.type !== 'all' || filters.category.length > 0) && (
        <button
          onClick={() => {
            updateFilters({
              search: '',
              type: 'all',
              category: [],
            });
          }}
          className="w-full px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-white rounded-lg font-medium transition-colors"
        >
          Reset Filters
        </button>
      )}
    </div>
  );
};
