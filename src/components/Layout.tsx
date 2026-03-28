import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Server, 
  Box, 
  Cpu, 
  CreditCard, 
  HardDrive, 
  Settings,
  LogOut,
  Bell,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: '运营大盘' },
  { to: '/users', icon: Users, label: '用户管理' },
  { to: '/instances', icon: Server, label: '实例管理' },
  { to: '/images', icon: Box, label: '镜像管理' },
  { to: '/models', icon: Cpu, label: '模型管理' },
  { to: '/finance', icon: CreditCard, label: '财务管理' },
  { to: '/resources', icon: HardDrive, label: '资源管理' },
  { to: '/settings', icon: Settings, label: '系统设置' },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Topbar */}
      <header className="h-16 glass-panel border-b-0 border-x-0 rounded-none flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-cyan-500 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            B
          </div>
          <span className="text-xl font-semibold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            BITAHUB ADMIN
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="全局搜索..." 
              className="glass-input pl-9 pr-4 py-1.5 rounded-full text-sm w-64 focus:w-80 transition-all"
            />
          </div>
          <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors">
            <Bell className="w-5 h-5 text-slate-300" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-medium">
              AD
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-medium">Admin User</div>
              <div className="text-xs text-slate-400">Super Admin</div>
            </div>
            <button className="p-2 rounded-full hover:bg-white/5 transition-colors text-slate-400 hover:text-white ml-2">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 glass-panel border-y-0 border-l-0 rounded-none flex flex-col py-6 overflow-y-auto">
          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  isActive 
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[inset_0_0_20px_rgba(6,182,212,0.1)]" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                )}
              >
                <item.icon className={cn("w-5 h-5", window.location.pathname === item.to ? "text-cyan-400" : "")} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
