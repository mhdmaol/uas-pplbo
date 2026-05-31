import React from 'react';
import { NavLink, useLocation } from 'react-router';
import {
  Cpu,
  LayoutDashboard,
  Wrench,
  Database,
  BookMarked,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { useBuild } from '../../../store/BuildContext';
import { cn } from '../ui/utils';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export function Sidebar() {
  const { savedBuilds, errorCount } = useBuild();
  const location = useLocation();

  const navItems: NavItem[] = [
    {
      path: '/',
      label: 'Dashboard',
      icon: <LayoutDashboard className="size-5" />,
    },
    {
      path: '/builder',
      label: 'PC Builder',
      icon: <Wrench className="size-5" />,
      badge: errorCount > 0 ? errorCount : undefined,
    },
    {
      path: '/catalog',
      label: 'Hardware Catalog',
      icon: <Database className="size-5" />,
    },
    {
      path: '/builds',
      label: 'Saved Builds',
      icon: <BookMarked className="size-5" />,
      badge: savedBuilds.length > 0 ? savedBuilds.length : undefined,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-950 border-r border-slate-800 flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
            <Cpu className="size-5 text-white" />
          </div>
          <div>
            <span className="text-white text-sm" style={{ fontWeight: 700, letterSpacing: '0.05em' }}>
              PCForge
            </span>
            <p className="text-slate-500" style={{ fontSize: '10px', lineHeight: 1.2 }}>Build Your Dream PC</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        <p className="text-slate-600 px-2 mb-3" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Navigation
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                isActive
                  ? 'bg-blue-600/15 text-blue-400 border border-blue-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className={cn(isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300')}>
                  {item.icon}
                </span>
                <span className="flex-1 text-sm">{item.label}</span>
                {item.badge !== undefined && (
                  <span className={cn(
                    'text-xs px-1.5 py-0.5 rounded-full min-w-[20px] text-center',
                    item.path === '/builder'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  )}>
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight className="size-3.5 text-blue-400 opacity-60" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom info */}
      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-900 rounded-lg p-3 border border-slate-800">
          <div className="flex items-center gap-2 mb-1.5">
            <Zap className="size-3.5 text-yellow-400" />
            <span className="text-slate-300" style={{ fontSize: '11px', fontWeight: 600 }}>Power Tip</span>
          </div>
          <p className="text-slate-500" style={{ fontSize: '10px', lineHeight: 1.5 }}>
            Always add 20% headroom to your PSU wattage for safe, stable operation.
          </p>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="size-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <span className="text-white" style={{ fontSize: '10px', fontWeight: 700 }}>U</span>
          </div>
          <div>
            <p className="text-slate-300" style={{ fontSize: '11px', fontWeight: 600 }}>Demo User</p>
            <p className="text-slate-600" style={{ fontSize: '10px' }}>user@pcforge.dev</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
