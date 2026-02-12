import React, { useState, useRef, useEffect } from 'react';
import { Bell, Moon, Sun, Menu, LogOut, User as UserIcon, ChevronDown, Zap } from 'lucide-react';
import { User } from '../../App';
import { mockAlerts } from '../../data/mockData';

interface HeaderProps {
  user: User;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export default function Header({ user, onLogout, darkMode, toggleDarkMode, sidebarOpen, toggleSidebar }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const unresolvedAlerts = mockAlerts.filter(a => !a.resolved);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-black/50 backdrop-blur-md border-b border-white/10 px-6 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-white/5 border border-transparent hover:border-white/10 rounded-xl transition-all"
          >
            <Menu className="w-6 h-6 text-white/70" />
          </button>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
               <Zap className="w-4 h-4 text-primary" />
               <h1 className="text-white font-bold tracking-tight">Mining Operations Control</h1>
            </div>
            <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Standard Protocol Active</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 hover:bg-white/5 border border-white/5 rounded-xl transition-all group"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            ) : (
              <Moon className="w-5 h-5 text-white/40 group-hover:scale-110 transition-transform" />
            )}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 hover:bg-white/5 border border-white/5 rounded-xl transition-all relative group"
            >
              <Bell className="w-5 h-5 text-white/40 group-hover:text-primary transition-colors" />
              {unresolvedAlerts.length > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-[#0a0a0a] rounded-2xl shadow-2xl border border-white/10 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-4 border-b border-white/10 bg-white/5">
                  <h3 className="text-white font-bold">Intelligence Feed</h3>
                  <p className="text-primary text-[10px] font-bold uppercase tracking-widest">{unresolvedAlerts.length} unresolved signals</p>
                </div>
                <div className="max-h-96 overflow-y-auto custom-scrollbar">
                  {unresolvedAlerts.length > 0 ? (
                    unresolvedAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="p-4 border-b border-white/5 hover:bg-white/[0.02] cursor-pointer transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                            alert.severity === 'critical' ? 'bg-red-500' :
                            alert.severity === 'high' ? 'bg-orange-500' :
                            'bg-primary'
                          }`}></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white leading-tight">{alert.message}</p>
                            <p className="text-white/40 text-[10px] mt-1 font-medium">{alert.mineName} • {new Date(alert.timestamp).toLocaleTimeString()}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-white/30 text-sm">No active signals</p>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-white/5 text-center">
                   <button className="text-primary text-[10px] font-bold uppercase tracking-widest hover:underline">Clear History</button>
                </div>
              </div>
            )}
          </div>

          <div className="w-px h-8 bg-white/10 mx-1" />

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 pl-2 pr-3 py-1.5 hover:bg-white/5 border border-white/5 rounded-2xl transition-all group"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-amber-700 flex items-center justify-center text-black font-bold text-sm shadow-inner group-hover:scale-105 transition-transform">
                {user.name.charAt(0)}
              </div>
              <div className="text-left hidden md:block">
                <p className="text-white font-bold text-xs">{user.name}</p>
                <p className="text-primary text-[9px] uppercase tracking-wider font-bold">{user.role.replace('_', ' ')}</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-white/30 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-3 w-64 bg-[#0a0a0a] rounded-2xl shadow-2xl border border-white/10 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="p-5 border-b border-white/10 bg-white/5">
                  <p className="text-white font-bold">{user.name}</p>
                  <p className="text-white/40 text-xs truncate">{user.email}</p>
                </div>
                <div className="p-2">
                   <div className="p-2 space-y-1">
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all text-sm">
                         <UserIcon className="w-4 h-4" />
                         <span>Identity Profile</span>
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all text-sm">
                         <Zap className="w-4 h-4" />
                         <span>Access Keys</span>
                      </button>
                   </div>
                   <div className="h-px bg-white/10 my-2 mx-2" />
                  <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-3 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all text-sm font-bold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Terminate Session</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}