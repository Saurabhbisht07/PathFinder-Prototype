import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Target,
  BarChart3,
  Map,
  FolderGit2,
  BookOpen,
  TrendingUp,
  MessageSquareCode,
  UserCheck,
  Compass,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', end: true },
    { label: 'My Career Matches', icon: Target, path: '/dashboard/recommendations' },
    { label: 'Skill Analysis', icon: BarChart3, path: '/dashboard/skills' },
    { label: 'Learning Roadmap', icon: Map, path: '/dashboard/roadmap' },
    { label: 'Recommended Projects', icon: FolderGit2, path: '/dashboard/projects' },
    { label: 'Learning Resources', icon: BookOpen, path: '/dashboard/resources' },
    { label: 'Progress Tracking', icon: TrendingUp, path: '/dashboard/progress' },
    { label: 'Career Copilot AI', icon: MessageSquareCode, path: '/dashboard/chat', badge: 'AI' },
    { label: 'Profile & Settings', icon: UserCheck, path: '/dashboard/profile' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-slate-800 bg-slate-900/60 backdrop-blur-xl flex flex-col justify-between h-[calc(100vh-4rem)] sticky top-16 hidden md:flex">
      <div className="p-4 space-y-6 overflow-y-auto">
        <div className="px-3 py-2 bg-slate-800/40 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-brand-600 to-purple-500 flex items-center justify-center font-bold text-white text-sm shadow-glow shrink-0">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-semibold text-white truncate">{user?.name || 'Developer'}</h4>
            <p className="text-xs text-slate-400 truncate">{user?.email || 'user@careerpath.ai'}</p>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="rounded-full bg-brand-500/30 text-brand-300 px-2 py-0.5 text-[10px] font-bold border border-brand-500/40">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/80 text-sm font-medium transition-all"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};
