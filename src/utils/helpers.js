import { format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (date) => {
  return format(new Date(date), 'MMM dd, yyyy');
};

export const formatMonthYear = (date) => {
  return format(new Date(date), 'MMM yyyy');
};

export const groupByMonth = (transactions) => {
  const grouped = {};
  transactions.forEach((tx) => {
    const date = typeof tx.date === 'string' ? new Date(tx.date) : tx.date;
    const monthKey = format(date, 'yyyy-MM');
    if (!grouped[monthKey]) {
      grouped[monthKey] = [];
    }
    grouped[monthKey].push(tx);
  });
  return grouped;
};

export const calculateBalance = (transactions, upToDate = new Date()) => {
  return transactions
    .filter((tx) => {
      const date = typeof tx.date === 'string' ? new Date(tx.date) : tx.date;
      return date <= upToDate;
    })
    .reduce((balance, tx) => {
      return tx.type === 'income' ? balance + tx.amount : balance - tx.amount;
    }, 0);
};

export const getMonthlyBalances = (transactions) => {
  const grouped = groupByMonth(transactions);
  const balances = [];
  let runningBalance = 0;

  Object.entries(grouped)
    .sort()
    .forEach(([monthKey, txs]) => {
      txs.forEach((tx) => {
        runningBalance += tx.type === 'income' ? tx.amount : -tx.amount;
      });
      try {
        const label = format(new Date(monthKey + '-01'), 'MMM');
        balances.push({
          month: monthKey,
          balance: runningBalance,
          label,
        });
      } catch (e) {
        // Skip if date parsing fails
      }
    });

  return balances;
};

export const computeInsights = (transactions) => {
  const expenses = transactions.filter((tx) => tx.type === 'expense');
  const income = transactions.filter((tx) => tx.type === 'income');

  // Total income and expenses
  const totalIncome = income.reduce((sum, tx) => sum + tx.amount, 0);
  const totalExpenses = expenses.reduce((sum, tx) => sum + tx.amount, 0);
  const totalBalance = totalIncome - totalExpenses;

  // Expenses by category
  const expensesByCategory = {};
  expenses.forEach((tx) => {
    expensesByCategory[tx.category] = (expensesByCategory[tx.category] || 0) + tx.amount;
  });

  // Top category
  const topCategory = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1])[0];
  const topCategoryName = topCategory?.[0] || 'N/A';
  const topCategoryAmount = topCategory?.[1] || 0;

  // Largest expense
  const largestExpense = expenses.sort((a, b) => b.amount - a.amount)[0];

  // Month-over-month comparison
  const grouped = groupByMonth(transactions);
  const monthlyExpenses = {};
  Object.entries(grouped).forEach(([month, txs]) => {
    monthlyExpenses[month] = txs
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);
  });

  const monthsArray = Object.entries(monthlyExpenses).sort();
  const currentMonthExpense = monthsArray[monthsArray.length - 1]?.[1] || 0;
  const prevMonthExpense = monthsArray[monthsArray.length - 2]?.[1] || 0;
  const monthOverMonthChange = currentMonthExpense - prevMonthExpense;

  return {
    totalIncome,
    totalExpenses,
    totalBalance,
    savingsRate: totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0,
    topCategoryName,
    topCategoryAmount,
    expensesByCategory,
    largestExpense,
    monthOverMonthChange,
    monthlyExpenses,
  };
};

export const filterTransactions = (transactions, filters) => {
  let filtered = [...transactions];

  if (filters.type && filters.type !== 'all') {
    filtered = filtered.filter((tx) => tx.type === filters.type);
  }

  if (filters.category && filters.category.length > 0) {
    filtered = filtered.filter((tx) => filters.category.includes(tx.category));
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (tx) =>
        tx.description.toLowerCase().includes(searchLower) ||
        tx.category.toLowerCase().includes(searchLower)
    );
  }

  if (filters.dateRange) {
    const { from, to } = filters.dateRange;
    if (from && to) {
      filtered = filtered.filter((tx) => {
        const date = typeof tx.date === 'string' ? new Date(tx.date) : tx.date;
        return isWithinInterval(date, {
          start: startOfMonth(new Date(from)),
          end: endOfMonth(new Date(to)),
        });
      });
    }
  }

  return filtered;
};
