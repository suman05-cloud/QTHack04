import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  Database, 
  Play, 
  ClipboardList, 
  Settings, 
  Brain,
  ChevronLeft,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { clsx } from 'clsx';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const { logout } = useAuthStore();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Models', href: '/models', icon: Layers },
    { name: 'Datasets', href: '/datasets', icon: Database },
    { name: 'Playground', href: '/playground', icon: Play },
    { name: 'Jobs', href: '/jobs', icon: ClipboardList },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside 
      className={clsx(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-slate-200 transition-all duration-300 ease-in-out",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-xl bg-primary-600 text-white shadow-lg overflow-hidden">
            <Brain size={24} />
          </div>
          {!collapsed && (
            <span className="text-xl font-bold text-slate-800 whitespace-nowrap">Antigravity AI</span>
          )}
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) => clsx(
              "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 group relative",
              isActive 
                ? "bg-primary-50 text-primary-700 shadow-sm" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon className={clsx("flex-shrink-0 h-5 w-5", collapsed ? "mx-auto" : "mr-3")} aria-hidden="true" />
            {!collapsed && <span>{item.name}</span>}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50 whitespace-nowrap">
                {item.name}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-100 space-y-1">
        <button
          onClick={logout}
          className="flex items-center w-full px-3 py-2 text-sm font-medium text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-700 transition-all duration-200 group"
        >
          <LogOut className={clsx("flex-shrink-0 h-5 w-5", collapsed ? "mx-auto" : "mr-3")} />
          {!collapsed && <span>Log out</span>}
        </button>
        
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center w-full px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:bg-slate-50 transition-all duration-200"
        >
          <ChevronLeft className={clsx("flex-shrink-0 h-5 w-5 transition-transform duration-300", collapsed ? "rotate-180 mx-auto" : "mr-3")} />
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
