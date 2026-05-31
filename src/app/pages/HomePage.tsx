import React from 'react';
import { useNavigate } from 'react-router';
import {
  Wrench,
  Database,
  BookMarked,
  TrendingUp,
  Cpu,
  CircuitBoard,
  MemoryStick,
  Zap,
  Monitor,
  ArrowRight,
  Activity,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { useBuild } from '../../store/BuildContext';
import { catalogData, getCatalogStats } from '../../data/catalog';
import { cn } from '../components/ui/utils';

export function HomePage() {
  const navigate = useNavigate();
  const { savedBuilds, slots, totalCost, totalPowerDraw } = useBuild();
  const stats = getCatalogStats();
  const activeComponents = Object.values(slots).filter(Boolean).length;

  const statCards = [
    {
      label: 'Catalog Components',
      value: stats.total,
      icon: <Database className="size-5" />,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      label: 'Saved Builds',
      value: savedBuilds.length,
      icon: <BookMarked className="size-5" />,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
    },
    {
      label: 'Current Build Cost',
      value: `$${totalCost.toFixed(0)}`,
      icon: <TrendingUp className="size-5" />,
      color: 'text-green-400',
      bg: 'bg-green-500/10 border-green-500/20',
    },
    {
      label: 'Current Build TDP',
      value: `${totalPowerDraw}W`,
      icon: <Zap className="size-5" />,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10 border-yellow-500/20',
    },
  ];

  const categoryCards = [
    { label: 'CPUs', count: stats.cpus, icon: <Cpu className="size-5" />, category: 'CPU', color: 'from-blue-600 to-blue-700' },
    { label: 'Motherboards', count: stats.mobos, icon: <CircuitBoard className="size-5" />, category: 'MOBO', color: 'from-purple-600 to-purple-700' },
    { label: 'RAM Kits', count: stats.ram, icon: <MemoryStick className="size-5" />, category: 'RAM', color: 'from-cyan-600 to-cyan-700' },
    { label: 'GPUs', count: stats.gpus, icon: <Monitor className="size-5" />, category: 'GPU', color: 'from-pink-600 to-pink-700' },
    { label: 'PSUs', count: stats.psus, icon: <Zap className="size-5" />, category: 'PSU', color: 'from-orange-600 to-orange-700' },
  ];

  const featuredComponents = catalogData.slice(0, 3);

  return (
    <div className="p-6 space-y-6 max-w-6xl">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-blue-900/40 via-slate-900 to-slate-900 rounded-2xl border border-blue-500/20 p-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400" style={{ fontSize: '11px', fontWeight: 600 }}>
              v1.0 — Production Ready
            </span>
          </div>
          <h2 className="text-white mb-2" style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1.2 }}>
            Build Your Perfect PC with<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Automated Compatibility
            </span>
          </h2>
          <p className="text-slate-400 mb-5" style={{ fontSize: '14px', maxWidth: '480px' }}>
            Select your components and let PCForge's compatibility engine validate socket types,
            memory compatibility, and power requirements in real time.
          </p>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => navigate('/builder')}
              className="bg-blue-600 hover:bg-blue-500 text-white"
              style={{ fontSize: '13px' }}
            >
              <Wrench className="size-4" />
              Start Building
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/catalog')}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
              style={{ fontSize: '13px' }}
            >
              <Database className="size-4" />
              Browse Catalog
            </Button>
          </div>
        </div>
        {/* Decorative */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
          <Cpu className="size-40 text-blue-400" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className={cn('bg-slate-900 rounded-xl border p-4', card.bg)}>
            <div className="flex items-center justify-between mb-3">
              <div className={cn('size-9 rounded-lg flex items-center justify-center', card.bg, card.color)}>
                {card.icon}
              </div>
              <Activity className="size-3.5 text-slate-600" />
            </div>
            <p className="text-white" style={{ fontSize: '22px', fontWeight: 800 }}>{card.value}</p>
            <p className="text-slate-500" style={{ fontSize: '11px' }}>{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Overview */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white" style={{ fontSize: '14px', fontWeight: 700 }}>Hardware Categories</h3>
              <p className="text-slate-500" style={{ fontSize: '11px' }}>{stats.total} total components</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/catalog')}
              className="text-blue-400 hover:text-blue-300"
              style={{ fontSize: '12px' }}
            >
              View All <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categoryCards.map((cat) => (
              <button
                key={cat.label}
                onClick={() => navigate('/catalog')}
                className="group flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-700 transition-all text-left"
              >
                <div className={cn('size-9 rounded-lg bg-gradient-to-br flex items-center justify-center text-white flex-shrink-0', cat.color)}>
                  {cat.icon}
                </div>
                <div>
                  <p className="text-white" style={{ fontSize: '13px', fontWeight: 600 }}>{cat.count}</p>
                  <p className="text-slate-500" style={{ fontSize: '11px' }}>{cat.label}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Current Build Snapshot */}
        <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white" style={{ fontSize: '14px', fontWeight: 700 }}>Current Build</h3>
              <p className="text-slate-500" style={{ fontSize: '11px' }}>{activeComponents}/5 components</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/builder')}
              className="text-blue-400 hover:text-blue-300"
              style={{ fontSize: '12px' }}
            >
              Edit <ArrowRight className="size-3.5" />
            </Button>
          </div>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex justify-between mb-1">
              <span className="text-slate-500" style={{ fontSize: '10px' }}>Build Progress</span>
              <span className="text-slate-400" style={{ fontSize: '10px' }}>{activeComponents * 20}%</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
                style={{ width: `${activeComponents * 20}%` }}
              />
            </div>
          </div>

          {/* Slot summary */}
          {[
            { key: 'cpu', label: 'CPU', icon: <Cpu className="size-3" /> },
            { key: 'mobo', label: 'Motherboard', icon: <CircuitBoard className="size-3" /> },
            { key: 'ram', label: 'RAM', icon: <MemoryStick className="size-3" /> },
            { key: 'gpu', label: 'GPU', icon: <Monitor className="size-3" /> },
            { key: 'psu', label: 'PSU', icon: <Zap className="size-3" /> },
          ].map(({ key, label, icon }) => {
            const comp = slots[key as keyof typeof slots];
            return (
              <div key={key} className="flex items-center gap-2.5 py-1.5">
                <div className={cn(
                  'size-5 rounded flex items-center justify-center',
                  comp ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-800 text-slate-600'
                )}>
                  {icon}
                </div>
                <span className="text-slate-500 flex-1" style={{ fontSize: '11px' }}>{label}</span>
                {comp ? (
                  <span className="text-slate-300 truncate max-w-[100px]" style={{ fontSize: '11px' }}>
                    {comp.model}
                  </span>
                ) : (
                  <span className="text-slate-700" style={{ fontSize: '11px' }}>Empty</span>
                )}
              </div>
            );
          })}

          {activeComponents > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-800 flex justify-between">
              <span className="text-slate-500" style={{ fontSize: '12px' }}>Total</span>
              <span className="text-blue-400" style={{ fontSize: '13px', fontWeight: 700 }}>
                ${totalCost.toFixed(2)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Recent Saved Builds */}
      {savedBuilds.length > 0 && (
        <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white" style={{ fontSize: '14px', fontWeight: 700 }}>Recent Builds</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/builds')}
              className="text-blue-400 hover:text-blue-300"
              style={{ fontSize: '12px' }}
            >
              View All <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {savedBuilds.slice(0, 3).map((build) => (
              <div key={build.id} className="bg-slate-800/50 rounded-xl p-3.5 border border-slate-700/50">
                <p className="text-white mb-1 truncate" style={{ fontSize: '13px', fontWeight: 600 }}>{build.name}</p>
                <p className="text-slate-500 mb-2" style={{ fontSize: '11px' }}>
                  {build.items.length} components
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-400" style={{ fontSize: '12px', fontWeight: 600 }}>
                    ${build.items.reduce((s, i) => s + i.component.price, 0).toFixed(0)}
                  </span>
                  <span className="text-slate-600" style={{ fontSize: '10px' }}>
                    {new Date(build.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
