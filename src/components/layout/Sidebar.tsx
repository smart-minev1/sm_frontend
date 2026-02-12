import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  FileText,
  Activity,
  Users,
  MessageSquare,
  Settings,
  Shield,
  UserCog
} from 'lucide-react';
import { User } from '../../App';

interface SidebarProps {
  user: User;
  isOpen: boolean;
}

export default function Sidebar({ user, isOpen }: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['site_manager', 'managing_director', 'rmb_inspector', 'admin'] },
    { path: '/mines', icon: Map, label: 'Mine Locations', roles: ['managing_director', 'rmb_inspector', 'admin'] },
    { path: '/reports', icon: FileText, label: 'Reports', roles: ['site_manager', 'managing_director', 'rmb_inspector', 'admin'] },
    { path: '/monitoring', icon: Activity, label: 'Live Monitoring', roles: ['site_manager', 'managing_director', 'rmb_inspector', 'admin'] },
    { path: '/workers', icon: Users, label: 'Worker Tracking', roles: ['site_manager', 'managing_director', 'rmb_inspector', 'admin'] },
    { path: '/feedback', icon: MessageSquare, label: 'Inspector Feedback', roles: ['rmb_inspector'] },
    { path: '/users', icon: UserCog, label: 'User Management', roles: ['admin', 'rmb_inspector'] },
    { path: '/settings', icon: Settings, label: 'Settings', roles: ['site_manager', 'managing_director', 'rmb_inspector', 'admin'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-[#0a0a0a] border-r border-white/10 transition-all duration-300 z-30 ${
        isOpen ? 'w-64' : 'w-0'
      } overflow-hidden`}
    >
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-black" />
          </div>
          <div className="min-w-0">
            <h2 className="text-primary font-bold truncate">SmartMine</h2>
            <p className="text-white/40 text-xs truncate uppercase tracking-widest">Gold Edition</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-1">
        {filteredNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-white/60 hover:text-primary hover:bg-white/5'
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 bg-black/50 backdrop-blur-md">
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-amber-700 flex items-center justify-center text-black font-bold">
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm truncate">{user.name}</p>
            <p className="text-primary text-[10px] uppercase tracking-wider truncate">{user.role.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}