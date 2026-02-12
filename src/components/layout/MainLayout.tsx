import React, { useState } from 'react';
import { User } from '../../App';
import Sidebar from './Sidebar';
import Header from './Header';

interface MainLayoutProps {
  user: User;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  children: React.ReactNode;
}

export default function MainLayout({ user, onLogout, darkMode, toggleDarkMode, children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#050505] flex text-white">
      <Sidebar user={user} isOpen={sidebarOpen} />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <Header
          user={user}
          onLogout={onLogout}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          sidebarOpen={sidebarOpen}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 p-6 overflow-auto bg-[#050505]">
          {children}
        </main>
      </div>
    </div>
  );
}
