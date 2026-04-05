import React from 'react';
import { useApp } from '../../context/AppContext';

export const RoleToggle = () => {
  const { role, updateRole } = useApp();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Role:</span>
      <select
        value={role}
        onChange={(e) => updateRole(e.target.value)}
        className="px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-medium text-sm border-0 cursor-pointer hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};
