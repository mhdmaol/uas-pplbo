import React, { useState, useMemo } from 'react';
import { Search, X, Check, SlidersHorizontal } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { IComponent, ComponentCategory, CPUSpec, MotherboardSpec, RAMSpec, PSUSpec, GPUSpec } from '../../../types';
import { catalogData } from '../../../data/catalog';
import { cn } from '../ui/utils';

interface ComponentSelectModalProps {
  open: boolean;
  category: ComponentCategory | null;
  currentSelection: IComponent | null;
  onSelect: (component: IComponent) => void;
  onClose: () => void;
}

const categoryLabels: Record<ComponentCategory, string> = {
  CPU: 'Processor (CPU)',
  MOBO: 'Motherboard',
  RAM: 'Memory (RAM)',
  PSU: 'Power Supply (PSU)',
  GPU: 'Graphics Card (GPU)',
};

function getSpecBadges(component: IComponent): string[] {
  const spec = component.specifications;
  switch (component.category) {
    case 'CPU': {
      const s = spec as CPUSpec;
      return [s.socketType, `${s.coreCount} Cores`, s.integratedGraphics ? 'iGPU' : 'No iGPU'];
    }
    case 'MOBO': {
      const s = spec as MotherboardSpec;
      return [s.socketType, s.chipset, s.formFactor, s.supportedMemoryType];
    }
    case 'RAM': {
      const s = spec as RAMSpec;
      return [s.memoryType, `${s.capacityGB}GB`, `${s.speedMHz}MHz`];
    }
    case 'PSU': {
      const s = spec as PSUSpec;
      return [`${s.wattage}W`, s.formFactor, s.efficiencyRating];
    }
    case 'GPU': {
      const s = spec as GPUSpec;
      return [s.pcieVersion, `${s.vramGB}GB VRAM`, s.memoryType];
    }
    default:
      return [];
  }
}

export function ComponentSelectModal({
  open,
  category,
  currentSelection,
  onSelect,
  onClose,
}: ComponentSelectModalProps) {
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'name'>('price_asc');

  const components = useMemo(() => {
    if (!category) return [];
    return catalogData.filter((c) => c.category === category);
  }, [category]);

  const brands = useMemo(() => {
    const brandSet = new Set(components.map((c) => c.brand));
    return ['All', ...Array.from(brandSet).sort()];
  }, [components]);

  const filtered = useMemo(() => {
    let result = components.filter((c) => {
      const matchSearch =
        search === '' ||
        `${c.brand} ${c.model}`.toLowerCase().includes(search.toLowerCase());
      const matchBrand = brandFilter === 'All' || c.brand === brandFilter;
      return matchSearch && matchBrand;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`);
    });

    return result;
  }, [components, search, brandFilter, sortBy]);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl max-h-[85vh] flex flex-col p-0 gap-0">
        {/* Header */}
        <DialogHeader className="px-5 pt-5 pb-4 border-b border-slate-800 flex-shrink-0">
          <DialogTitle className="text-white" style={{ fontSize: '16px', fontWeight: 700 }}>
            Select {category ? categoryLabels[category] : ''}
          </DialogTitle>
          <p className="text-slate-500" style={{ fontSize: '12px' }}>
            {filtered.length} components available
          </p>
        </DialogHeader>

        {/* Filters */}
        <div className="px-5 py-3 border-b border-slate-800 flex-shrink-0 space-y-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
            <Input
              placeholder={`Search ${category ? categoryLabels[category] : 'components'}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="size-3.5 text-slate-500" />
            {/* Brand filter */}
            <div className="flex gap-1.5 flex-wrap">
              {brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setBrandFilter(brand)}
                  className={cn(
                    'px-2.5 py-1 rounded-md border transition-all',
                    brandFilter === brand
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                  )}
                  style={{ fontSize: '11px', fontWeight: 500 }}
                >
                  {brand}
                </button>
              ))}
            </div>
            {/* Sort */}
            <div className="ml-auto flex gap-1.5">
              {[
                { key: 'price_asc', label: 'Price ↑' },
                { key: 'price_desc', label: 'Price ↓' },
                { key: 'name', label: 'Name' },
              ].map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSortBy(s.key as typeof sortBy)}
                  className={cn(
                    'px-2 py-1 rounded-md border transition-all',
                    sortBy === s.key
                      ? 'bg-slate-700 border-slate-600 text-slate-200'
                      : 'bg-slate-800 border-slate-700 text-slate-500 hover:text-slate-400'
                  )}
                  style={{ fontSize: '10px' }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Component List */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-2 min-h-0">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <Search className="size-8 text-slate-700 mx-auto mb-2" />
              <p className="text-slate-500" style={{ fontSize: '13px' }}>No components match your search</p>
            </div>
          ) : (
            filtered.map((component) => {
              const isSelected = currentSelection?.id === component.id;
              const badges = getSpecBadges(component);
              return (
                <button
                  key={component.id}
                  onClick={() => { onSelect(component); onClose(); }}
                  className={cn(
                    'w-full flex items-center gap-4 p-3.5 rounded-xl border transition-all text-left',
                    isSelected
                      ? 'bg-blue-600/10 border-blue-500/40 shadow-blue-500/10 shadow-md'
                      : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800'
                  )}
                >
                  {/* Selection indicator */}
                  <div className={cn(
                    'size-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all',
                    isSelected ? 'border-blue-500 bg-blue-500' : 'border-slate-600'
                  )}>
                    {isSelected && <Check className="size-3 text-white" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white truncate" style={{ fontSize: '13px', fontWeight: 600 }}>
                        {component.brand} {component.model}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {badges.map((badge, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-400"
                          style={{ fontSize: '10px' }}
                        >
                          {badge}
                        </span>
                      ))}
                      {component.tdp > 0 && (
                        <span className="px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20" style={{ fontSize: '10px' }}>
                          {component.tdp}W TDP
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="text-blue-400" style={{ fontSize: '15px', fontWeight: 700 }}>
                      ${component.price.toFixed(2)}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 flex-shrink-0">
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200"
            style={{ fontSize: '13px' }}
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
