import React, { useState, useMemo } from 'react';
import {
  Cpu,
  CircuitBoard,
  MemoryStick,
  Zap,
  Monitor,
  Search,
  SlidersHorizontal,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { catalogData } from '../../data/catalog';
import { IComponent, ComponentCategory, CPUSpec, MotherboardSpec, RAMSpec, PSUSpec, GPUSpec } from '../../types';
import { useBuild } from '../../store/BuildContext';
import { toast } from 'sonner';
import { cn } from '../components/ui/utils';

const categoryTabs: { key: ComponentCategory | 'ALL'; label: string; icon: React.ReactNode }[] = [
  { key: 'ALL', label: 'All', icon: <SlidersHorizontal className="size-3.5" /> },
  { key: 'CPU', label: 'CPU', icon: <Cpu className="size-3.5" /> },
  { key: 'MOBO', label: 'Motherboard', icon: <CircuitBoard className="size-3.5" /> },
  { key: 'RAM', label: 'RAM', icon: <MemoryStick className="size-3.5" /> },
  { key: 'GPU', label: 'GPU', icon: <Monitor className="size-3.5" /> },
  { key: 'PSU', label: 'PSU', icon: <Zap className="size-3.5" /> },
];

const categoryColors: Record<ComponentCategory, string> = {
  CPU: 'from-blue-600 to-blue-700',
  MOBO: 'from-purple-600 to-purple-700',
  RAM: 'from-cyan-600 to-cyan-700',
  GPU: 'from-pink-600 to-pink-700',
  PSU: 'from-orange-600 to-orange-700',
};

const categoryIcons: Record<ComponentCategory, React.ReactNode> = {
  CPU: <Cpu className="size-5" />,
  MOBO: <CircuitBoard className="size-5" />,
  RAM: <MemoryStick className="size-5" />,
  GPU: <Monitor className="size-5" />,
  PSU: <Zap className="size-5" />,
};

function getSpecRows(component: IComponent): { label: string; value: string }[] {
  const spec = component.specifications;
  switch (component.category) {
    case 'CPU': {
      const s = spec as CPUSpec;
      return [
        { label: 'Socket', value: s.socketType },
        { label: 'Cores', value: `${s.coreCount}` },
        { label: 'iGPU', value: s.integratedGraphics ? 'Yes' : 'No' },
        { label: 'TDP', value: `${component.tdp}W` },
      ];
    }
    case 'MOBO': {
      const s = spec as MotherboardSpec;
      return [
        { label: 'Socket', value: s.socketType },
        { label: 'Chipset', value: s.chipset },
        { label: 'Form', value: s.formFactor },
        { label: 'Memory', value: s.supportedMemoryType },
      ];
    }
    case 'RAM': {
      const s = spec as RAMSpec;
      return [
        { label: 'Type', value: s.memoryType },
        { label: 'Capacity', value: `${s.capacityGB}GB` },
        { label: 'Speed', value: `${s.speedMHz}MHz` },
        { label: 'TDP', value: `${component.tdp}W` },
      ];
    }
    case 'PSU': {
      const s = spec as PSUSpec;
      return [
        { label: 'Wattage', value: `${s.wattage}W` },
        { label: 'Form', value: s.formFactor },
        { label: 'Rating', value: s.efficiencyRating },
        { label: 'TDP', value: 'Passive' },
      ];
    }
    case 'GPU': {
      const s = spec as GPUSpec;
      return [
        { label: 'PCIe', value: s.pcieVersion },
        { label: 'VRAM', value: `${s.vramGB}GB` },
        { label: 'Mem Type', value: s.memoryType },
        { label: 'TDP', value: `${component.tdp}W` },
      ];
    }
    default:
      return [];
  }
}

function ComponentCard({ component }: { component: IComponent }) {
  const { addToSlot, slots } = useBuild();
  const slotKey = component.category.toLowerCase() as keyof typeof slots;
  const isInBuild = slots[slotKey]?.id === component.id;
  const specRows = getSpecRows(component);

  function handleAdd() {
    addToSlot(component);
    toast.success(`${component.brand} ${component.model} added to build`, {
      description: component.category === 'PSU' ? `${(component.specifications as PSUSpec).wattage}W · ${(component.specifications as PSUSpec).efficiencyRating}` : `$${component.price.toFixed(2)}`,
      duration: 2000,
    });
  }

  return (
    <div className={cn(
      'group bg-slate-900 rounded-xl border transition-all duration-200 overflow-hidden flex flex-col',
      isInBuild
        ? 'border-blue-500/40 shadow-blue-500/10 shadow-lg'
        : 'border-slate-800 hover:border-slate-700'
    )}>
      {/* Card Header */}
      <div className={cn('p-4 bg-gradient-to-br relative overflow-hidden', categoryColors[component.category])}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -right-4 -top-4 size-20 text-white/30">
            {categoryIcons[component.category]}
          </div>
        </div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-2">
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-white" style={{ fontSize: '10px', fontWeight: 600 }}>
              {component.category}
            </span>
            {isInBuild && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/30 text-green-200" style={{ fontSize: '10px', fontWeight: 600 }}>
                <CheckCircle2 className="size-2.5" /> In Build
              </span>
            )}
          </div>
          <p className="text-white/70" style={{ fontSize: '11px' }}>{component.brand}</p>
          <p className="text-white" style={{ fontSize: '14px', fontWeight: 700, lineHeight: 1.3 }}>
            {component.model}
          </p>
        </div>
      </div>

      {/* Specs */}
      <div className="p-4 flex-1">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          {specRows.map((row) => (
            <div key={row.label}>
              <p className="text-slate-600" style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{row.label}</p>
              <p className="text-slate-300" style={{ fontSize: '11px', fontWeight: 500 }}>{row.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-800 flex items-center justify-between">
        <span className="text-blue-400" style={{ fontSize: '16px', fontWeight: 800 }}>
          ${component.price.toFixed(2)}
        </span>
        <Button
          size="sm"
          onClick={handleAdd}
          className={cn(
            'h-8 gap-1.5',
            isInBuild
              ? 'bg-green-600/20 text-green-400 border border-green-500/30 hover:bg-green-600/30'
              : 'bg-blue-600 hover:bg-blue-500 text-white'
          )}
          style={{ fontSize: '12px' }}
        >
          {isInBuild ? (
            <><CheckCircle2 className="size-3.5" /> In Build</>
          ) : (
            <><Plus className="size-3.5" /> Add to Build</>
          )}
        </Button>
      </div>
    </div>
  );
}

export function CatalogPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<ComponentCategory | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'name' | 'tdp'>('price_asc');
  const [brandFilter, setBrandFilter] = useState<string>('All');

  const brands = useMemo(() => {
    const filtered = activeCategory === 'ALL'
      ? catalogData
      : catalogData.filter((c) => c.category === activeCategory);
    const brandSet = new Set(filtered.map((c) => c.brand));
    return ['All', ...Array.from(brandSet).sort()];
  }, [activeCategory]);

  const filtered = useMemo(() => {
    let result = catalogData.filter((c) => {
      const matchCat = activeCategory === 'ALL' || c.category === activeCategory;
      const matchSearch =
        search === '' ||
        `${c.brand} ${c.model}`.toLowerCase().includes(search.toLowerCase());
      const matchBrand = brandFilter === 'All' || c.brand === brandFilter;
      return matchCat && matchSearch && matchBrand;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'tdp') return b.tdp - a.tdp;
      return `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`);
    });

    return result;
  }, [activeCategory, search, brandFilter, sortBy]);

  return (
    <div className="p-6 space-y-5">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
          <Input
            placeholder="Search components..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 h-10 w-full"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-slate-900 border border-slate-700 text-slate-300 rounded-md px-3 py-2 h-10 outline-none"
            style={{ fontSize: '12px' }}
          >
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name">Name A–Z</option>
            <option value="tdp">Highest TDP</option>
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categoryTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveCategory(tab.key); setBrandFilter('All'); }}
            className={cn(
              'flex items-center gap-1.5 px-3.5 py-2 rounded-lg border whitespace-nowrap transition-all',
              activeCategory === tab.key
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200'
            )}
            style={{ fontSize: '12px', fontWeight: 500 }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Brand Filters */}
      {brands.length > 2 && (
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setBrandFilter(brand)}
              className={cn(
                'px-3 py-1.5 rounded-lg border transition-all',
                brandFilter === brand
                  ? 'bg-slate-700 border-slate-600 text-slate-200'
                  : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
              )}
              style={{ fontSize: '11px' }}
            >
              {brand}
            </button>
          ))}
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-slate-500" style={{ fontSize: '12px' }}>
          Showing <span className="text-slate-300 font-semibold">{filtered.length}</span> components
        </p>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Search className="size-12 text-slate-700 mx-auto mb-3" />
          <p className="text-slate-500" style={{ fontSize: '14px' }}>No components match your filters</p>
          <button
            onClick={() => { setSearch(''); setBrandFilter('All'); setActiveCategory('ALL'); }}
            className="mt-2 text-blue-400 hover:text-blue-300 transition-colors"
            style={{ fontSize: '12px' }}
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((component) => (
            <ComponentCard key={component.id} component={component} />
          ))}
        </div>
      )}
    </div>
  );
}