import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MapPin, ScanSearch, Settings } from 'lucide-react';

const items = [
  { path: '/', icon: LayoutDashboard, label: 'Home', end: true },
  { path: '/fields', icon: MapPin, label: 'Fields' },
  { path: '/ai-analysis', icon: ScanSearch, label: 'AI' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export const BottomNav: React.FC = () => (
  <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-safe shadow-[0_-4px_24px_-8px_rgba(0,0,0,0.1)] flex items-center justify-around px-2 h-16" aria-label="Mobile navigation">
    {items.map(({ path, icon: Icon, label, end }) => (
      <NavLink
        key={path}
        to={path}
        end={end}
        className={({ isActive }) =>
          `flex flex-col items-center justify-center flex-1 min-w-[64px] h-full gap-1 transition-all outline-none relative
          ${isActive ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white font-medium'}`
        }
      >
        {({ isActive }) => (
          <>
            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] uppercase tracking-wider">{label}</span>
            {isActive && (
              <span className="absolute top-0 inset-x-0 h-0.5 bg-emerald-500 rounded-b-full mx-auto w-1/2" />
            )}
          </>
        )}
      </NavLink>
    ))}
  </nav>
);
