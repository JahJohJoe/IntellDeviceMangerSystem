import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Cpu, 
  Users, 
  Settings, 
  LogOut,
  Menu
} from 'lucide-react';
import { clsx } from 'clsx';

export const AdminLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-surface/80 backdrop-blur-md border-r border-slate-200 fixed h-full z-10 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Cpu className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-800">IntellDevice</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavItem to="/devices" icon={<Cpu size={20} />} label="Devices" />
          <NavItem to="/users" icon={<Users size={20} />} label="Team" />
          <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-500 hover:text-error hover:bg-red-50 rounded-xl transition-colors">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64">
        <header className="h-16 bg-surface/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
          <button className="md:hidden text-slate-500">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-4 ml-auto">
            <div className="flex flex-col text-right">
              <span className="text-sm font-semibold text-slate-800">Admin User</span>
              <span className="text-xs text-slate-500">Super Admin</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
              <img src="https://ui-avatars.com/api/?name=Admin+User&background=2563EB&color=fff" alt="Admin" />
            </div>
          </div>
        </header>

        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      clsx(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
        isActive 
          ? "bg-primary text-white shadow-soft font-semibold" 
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
      )
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);
