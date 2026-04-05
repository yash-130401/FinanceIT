import React, { useState } from 'react';
import { Edit2, Trash2, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { filterTransactions, formatCurrency, formatDate } from '../../utils/helpers';
import { categoryColors } from '../../data/mockData';
import { AddEditTransaction } from './AddEditTransaction';

export const TransactionList = () => {
  const { transactions, filters, deleteTransaction, role } = useApp();
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isAddingTransaction, setIsAddingTransaction] = useState(false);
  const [sortKey, setSortKey] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  const filtered = filterTransactions(transactions, filters);

  let sorted = [...filtered];
  sorted.sort((a, b) => {
    let aVal, bVal;
    switch (sortKey) {
      case 'date':
        aVal = new Date(a.date);
        bVal = new Date(b.date);
        break;
      case 'amount':
        aVal = a.amount;
        bVal = b.amount;
        break;
      case 'description':
        aVal = a.description;
        bVal = b.description;
        break;
      default:
        return 0;
    }

    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const SortButton = ({ label, value }) => (
    <button
      onClick={() => handleSort(value)}
      className="px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
    >
      {label}
      {sortKey === value && (
        <span className="ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>
      )}
    </button>
  );

  return (
    <div className="space-y-4">
      {role === 'admin' && (
        <button
          onClick={() => setIsAddingTransaction(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
        >
          <Plus size={20} />
          Add Transaction
        </button>
      )}

      {isAddingTransaction && (
        <AddEditTransaction
          onClose={() => setIsAddingTransaction(false)}
        />
      )}

      {editingTransaction && (
        <AddEditTransaction
          transaction={editingTransaction}
          onClose={() => setEditingTransaction(null)}
        />
      )}

      <div className="card overflow-hidden">
        {sorted.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No transactions found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <SortButton label="Date" value="date" />
                  </th>
                  <th className="px-6 py-3 text-left">
                    <SortButton label="Description" value="description" />
                  </th>
                  <th className="px-6 py-3 text-left">Category</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-right">
                    <SortButton label="Amount" value="amount" />
                  </th>
                  {role === 'admin' && (
                    <th className="px-6 py-3 text-right">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {sorted.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm">
                      {formatDate(transaction.date)}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                      {transaction.description}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className="px-3 py-1 rounded-full text-white text-xs font-medium"
                        style={{
                          backgroundColor: categoryColors[transaction.category],
                        }}
                      >
                        {transaction.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-xs font-medium ${
                          transaction.type === 'income'
                            ? 'bg-green-600'
                            : 'bg-red-600'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-right text-slate-900 dark:text-white">
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </td>
                    {role === 'admin' && (
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingTransaction(transaction)}
                            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => deleteTransaction(transaction.id)}
                            className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
