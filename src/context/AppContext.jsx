import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';

const AppContext = createContext();

// Initialize transactions from mock data
const initializeTransactions = () => {
  try {
    const saved = localStorage.getItem('finance-dashboard-transactions');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate that transactions have proper date format
      if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0].date === 'string') {
        return parsed;
      }
    }
  } catch (e) {
    console.log('Could not parse saved transactions, using mock data');
  }
  // Clear old data and use fresh mock data
  localStorage.removeItem('finance-dashboard-transactions');
  return mockTransactions;
};

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(initializeTransactions());
  const [filters, setFilters] = useState({
    type: 'all',
    category: [],
    search: '',
    dateRange: null,
  });
  const [role, setRole] = useState(() =>
    localStorage.getItem('finance-dashboard-role') || 'viewer'
  );
  const [theme, setTheme] = useState(() =>
    localStorage.getItem('finance-dashboard-theme') || 'dark'
  );

  // Apply theme to DOM whenever theme changes
  useEffect(() => {
    localStorage.setItem('finance-dashboard-theme', theme);
    const htmlElement = document.documentElement;
    console.log('🎨 Theme changed to:', theme);
    console.log('📝 HTML element classes before:', htmlElement.className);

    if (theme === 'dark') {
      htmlElement.classList.add('dark');
      console.log('✅ Added dark class');
    } else {
      htmlElement.classList.remove('dark');
      console.log('✅ Removed dark class');
    }

    console.log('📝 HTML element classes after:', htmlElement.className);
  }, [theme]);

  // Persist role
  useEffect(() => {
    console.log('Setting role to:', role);
    localStorage.setItem('finance-dashboard-role', role);
  }, [role]);

  // Persist transactions
  useEffect(() => {
    localStorage.setItem('finance-dashboard-transactions', JSON.stringify(transactions));
  }, [transactions]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const updateRole = (newRole) => {
    setRole(newRole);
  };

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Math.max(...transactions.map((t) => t.id), 0) + 1,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const editTransaction = (id, updates) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const value = {
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    filters,
    updateFilters,
    role,
    updateRole,
    theme,
    toggleTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
