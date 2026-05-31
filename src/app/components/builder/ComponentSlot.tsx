import React from 'react';
import { Plus, X, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { IComponent, ComponentCategory, CPUSpec, MotherboardSpec, RAMSpec, PSUSpec, GPUSpec } from '../../../types';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';

interface ComponentSlotProps {
  category: ComponentCategory;
  label: string;
  icon: React.ReactNode;
  selected: IComponent | null;
  hasCompatibilityError: boolean;
  onSelect: () => void;
  onRemove: () => void;
}

function getSubtitle(component: IComponent): string {
  const spec = component.specifications;
  switch (component.category) {
    case 'CPU': {
      const s = spec as CPUSpec;
      return `${s.socketType} · ${s.coreCount} Cores · ${s.integratedGraphics ? 'iGPU' : 'No iGPU'}`;
    }
    case 'MOBO': {
      const s = spec as MotherboardSpec;
      return `${s.socketType} · ${s.chipset} · ${s.formFactor} · ${s.supportedMemoryType}`;
    }
    case 'RAM': {
      const s = spec as RAMSpec;
      return `${s.memoryType} · ${s.capacityGB}GB · ${s.speedMHz}MHz`;
    }
    case 'PSU': {
      const s = spec as PSUSpec;
      return `${s.wattage}W · ${s.formFactor} · ${s.efficiencyRating}`;
    }
    case 'GPU': {
      const s = spec as GPUSpec;
      return `${s.pcieVersion} · ${s.vramGB}GB ${s.memoryType}`;
    }
    default:
      return '';
  }
}

export function ComponentSlot({
  category,
  label,
  icon,
  selected,
  hasCompatibilityError,
  onSelect,
  onRemove,
}: ComponentSlotProps) {
  if (selected) {
    return (
      <div
        className={cn(
          'group relative bg-slate-900 border rounded-xl p-4 transition-all duration-200 cursor-pointer',
          hasCompatibilityError
            ? 'border-red-500/40 shadow-red-500/10 shadow-md'
            : 'border-blue-500/30 shadow-blue-500/5 shadow-md hover:border-blue-400/50'
        )}
        onClick={onSelect}
      >
        <div className="flex items-center gap-4">
          {/* Category Icon */}
          <div className={cn(
            'size-12 rounded-xl flex items-center justify-center flex-shrink-0',
            hasCompatibilityError
              ? 'bg-red-500/10 text-red-400'
              : 'bg-blue-500/10 text-blue-400'
          )}>
            {icon}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-slate-500" style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {label}
              </span>
              {hasCompatibilityError ? (
                <AlertCircle className="size-3 text-red-400" />
              ) : (
                <CheckCircle2 className="size-3 text-green-400" />
              )}
            </div>
            <p className="text-white truncate" style={{ fontSize: '13px', fontWeight: 600 }}>
              {selected.brand} {selected.model}
            </p>
            <p className="text-slate-500 truncate" style={{ fontSize: '11px' }}>
              {getSubtitle(selected)}
            </p>
          </div>

          {/* Price + Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="text-right">
              <p className="text-blue-400" style={{ fontSize: '13px', fontWeight: 700 }}>
                ${selected.price.toFixed(2)}
              </p>
              {selected.tdp > 0 && (
                <p className="text-slate-500" style={{ fontSize: '10px' }}>
                  {selected.tdp}W TDP
                </p>
              )}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onRemove(); }}
              className="size-7 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-500 flex items-center justify-center transition-all border border-slate-700 hover:border-red-500/30 opacity-0 group-hover:opacity-100"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={onSelect}
      className="w-full bg-slate-900/50 border border-slate-800 border-dashed rounded-xl p-4 flex items-center gap-4 hover:border-blue-500/40 hover:bg-slate-900 transition-all duration-200 group"
    >
      <div className="size-12 rounded-xl bg-slate-800/60 flex items-center justify-center text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 text-left">
        <p className="text-slate-600" style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {label}
        </p>
        <p className="text-slate-500 group-hover:text-slate-400 transition-colors" style={{ fontSize: '13px' }}>
          Click to select {label}
        </p>
      </div>
      <div className="size-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-600 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-all">
        <Plus className="size-3.5" />
      </div>
    </button>
  );
}
