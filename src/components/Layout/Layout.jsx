import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { MobileHeader } from './MobileHeader';

export const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-slate-950">
      {/* Mobile Header */}
      <MobileHeader isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className="flex flex-1 overflow-hidden flex-col md:flex-row pt-16 md:pt-0">
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
        <main className="flex-1 overflow-auto pb-12 md:pb-0 bg-white dark:bg-slate-950">
          <div className="pt-12 md:pt-6 px-4 md:px-6 pb-4 md:pb-6 max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};
