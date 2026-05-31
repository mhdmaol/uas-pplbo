import React from 'react';
import { useLocation } from 'react-router';
import { Bell, Search } from 'lucide-react';
import { useBuild } from '../../../store/BuildContext';

const routeTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Welcome back — ready to build?' },
  '/builder': { title: 'PC Builder', subtitle: 'Assemble your perfect rig' },
  '/catalog': { title: 'Hardware Catalog', subtitle: 'Browse all available components' },
  '/builds': { title: 'Saved Builds', subtitle: 'Your saved PC configurations' },
};

export function Header() {
  const location = useLocation();
  const meta = routeTitles[location.pathname] ?? { title: 'PCForge', subtitle: '' };
  const { errorCount, warningCount } = useBuild();

  return (
    <header className="h-16 bg-slate-950/80 backdrop-blur border-b border-slate-800 px-6 flex items-center justify-between flex-shrink-0 sticky top-0 z-10">
      <div>
        <h1 className="text-white" style={{ fontSize: '16px', fontWeight: 700 }}>{meta.title}</h1>
        <p className="text-slate-500" style={{ fontSize: '12px' }}>{meta.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Compatibility status pill */}
        {location.pathname === '/builder' && (
          <div className="flex items-center gap-2">
            {errorCount > 0 && (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400" style={{ fontSize: '11px' }}>
                <span className="size-1.5 rounded-full bg-red-400 animate-pulse" />
                {errorCount} {errorCount === 1 ? 'Error' : 'Errors'}
              </span>
            )}
            {warningCount > 0 && (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400" style={{ fontSize: '11px' }}>
                <span className="size-1.5 rounded-full bg-yellow-400" />
                {warningCount} {warningCount === 1 ? 'Warning' : 'Warnings'}
              </span>
            )}
            {errorCount === 0 && warningCount === 0 && (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400" style={{ fontSize: '11px' }}>
                <span className="size-1.5 rounded-full bg-green-400" />
                Compatible
              </span>
            )}
          </div>
        )}

        <div className="size-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center cursor-pointer transition-colors border border-slate-700">
          <Bell className="size-4 text-slate-400" />
        </div>
      </div>
    </header>
  );
}
