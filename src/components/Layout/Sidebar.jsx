import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Grid3x3, ArrowRightLeft, Lightbulb, Sun, Eye, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const { role, updateRole, theme, toggleTheme } = useApp();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Grid3x3 },
    { path: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
    { path: '/insights', label: 'Insights', icon: Lightbulb },
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-20"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } fixed md:static w-64 h-[calc(100vh-4rem)] md:h-screen bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 z-30 flex flex-col top-16 md:top-0 overflow-y-auto md:overflow-y-visible`}
      >
        {/* Logo - Hidden on mobile */}
        <div className="hidden md:block p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500 rounded-lg">
              <Shield size={24} className="text-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">FinanceIT</h2>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 md:p-6 space-y-3">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-full font-medium transition-all ${
                isActive(path)
                  ? 'bg-teal-500 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* Settings at Bottom */}
        <div className="border-t border-slate-200 dark:border-slate-800 p-4 md:p-6 space-y-4">
          {/* Role Selector */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-500 font-semibold">
              Role
            </label>
            <div className="flex gap-2 bg-slate-100 dark:bg-slate-900 rounded-full p-1">
              <button
                onClick={() => updateRole('admin')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors text-sm flex-1 ${
                  role === 'admin'
                    ? 'bg-teal-500 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Shield size={16} />
                Admin
              </button>
              <button
                onClick={() => updateRole('viewer')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors text-sm flex-1 ${
                  role === 'viewer'
                    ? 'bg-teal-500 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Eye size={16} />
                Viewer
              </button>
            </div>
          </div>

          {/* Theme Toggle */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-500 font-semibold">
              Theme
            </label>
            <button
              onClick={toggleTheme}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white font-medium transition-colors border border-slate-200 dark:border-slate-700"
            >
              <Sun size={18} />
              Switch to {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
