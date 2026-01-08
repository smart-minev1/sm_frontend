import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  FileText,
  Activity,
  Users,
  MessageSquare,
  Settings,
  Shield,
  UserCog,
  Home
} from 'lucide-react';
import { User } from '../../App';

interface SidebarProps {
  user: User;
  isOpen: boolean;
}

export default function Sidebar({ user, isOpen }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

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
      className={`fixed left-0 top-0 h-screen bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-all duration-300 z-30 ${
        isOpen ? 'w-64' : 'w-0'
      } overflow-hidden`}
    >
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0">
            <h2 className="text-slate-900 dark:text-slate-100 truncate">SmartMine</h2>
            <p className="text-slate-500 dark:text-slate-400 truncate">Monitor</p>
          </div>
        </button>
      </div>

      <nav className="p-4 space-y-1">
        {filteredNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
          <p className="text-slate-900 dark:text-slate-100 truncate">{user.name}</p>
          <p className="text-slate-500 dark:text-slate-400 truncate">{user.role.replace('_', ' ')}</p>
          {user.company && (
            <p className="text-slate-600 dark:text-slate-500 mt-1 truncate">{user.company}</p>
          )}
        </div>
      </div>
    </aside>
  );
}
