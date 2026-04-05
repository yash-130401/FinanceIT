import { subMonths, startOfMonth, endOfMonth } from 'date-fns';

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Salary', 'Freelance'];

const descriptions = {
  Food: ['Grocery Store', 'Restaurant', 'Coffee Shop', 'Delivery Service', 'Bakery'],
  Transport: ['Gas Station', 'Taxi', 'Public Transit', 'Parking', 'Car Maintenance'],
  Shopping: ['Clothing Store', 'Electronics', 'Home Decor', 'Online Retailer', 'Bookstore'],
  Bills: ['Electricity', 'Water', 'Internet', 'Phone Bill', 'Insurance'],
  Entertainment: ['Movie Theater', 'Spotify', 'Gaming', 'Concert Tickets', 'Streaming Service'],
  Healthcare: ['Pharmacy', 'Doctor Visit', 'Dental', 'Gym', 'Medical Equipment'],
  Salary: ['Monthly Salary', 'Bonus'],
  Freelance: ['Project Payment', 'Consulting Fee', 'Freelance Work'],
};

function generateMockTransactions() {
  const transactions = [];
  let id = 1;

  // Generate transactions for the last 6 months
  for (let monthsAgo = 5; monthsAgo >= 0; monthsAgo--) {
    const monthDate = subMonths(new Date(), monthsAgo);
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);

    // 2-3 income transactions per month
    transactions.push({
      id: id++,
      date: new Date(monthStart.getTime() + Math.random() * (monthEnd - monthStart) * 0.3).toISOString(),
      description: 'Monthly Salary',
      amount: 4500,
      category: 'Salary',
      type: 'income',
    });

    if (Math.random() > 0.5) {
      transactions.push({
        id: id++,
        date: new Date(monthStart.getTime() + Math.random() * (monthEnd - monthStart) * 0.6).toISOString(),
        description: 'Freelance Project',
        amount: Math.round(500 + Math.random() * 1500),
        category: 'Freelance',
        type: 'income',
      });
    }

    // 15-25 expense transactions per month
    const expensesCount = 15 + Math.floor(Math.random() * 11);
    for (let i = 0; i < expensesCount; i++) {
      const expenseCategory = categories.filter(c => c !== 'Salary' && c !== 'Freelance')[Math.floor(Math.random() * 6)];
      const amounts = {
        Food: [8, 15, 35, 50, 12],
        Transport: [20, 15, 5, 10, 80],
        Shopping: [30, 80, 120, 45, 25],
        Bills: [100, 80, 50, 40, 120],
        Entertainment: [15, 12, 50, 80, 9.99],
        Healthcare: [30, 100, 50, 45, 20],
      };

      const amount = amounts[expenseCategory][Math.floor(Math.random() * amounts[expenseCategory].length)];

      transactions.push({
        id: id++,
        date: new Date(monthStart.getTime() + Math.random() * (monthEnd - monthStart)).toISOString(),
        description: descriptions[expenseCategory][Math.floor(Math.random() * descriptions[expenseCategory].length)],
        amount,
        category: expenseCategory,
        type: 'expense',
      });
    }
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const mockTransactions = generateMockTransactions();

export const categoryColors = {
  Food: '#3b82f6',
  Transport: '#8b5cf6',
  Shopping: '#ec4899',
  Bills: '#f59e0b',
  Entertainment: '#10b981',
  Healthcare: '#ef4444',
  Salary: '#06b6d4',
  Freelance: '#14b8a6',
};
