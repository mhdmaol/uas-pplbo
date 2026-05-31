import React, { useState } from 'react';
import {
  Cpu,
  CircuitBoard,
  MemoryStick,
  Zap,
  Monitor,
  Save,
  Trash2,
  RefreshCw,
  DollarSign,
  Check,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ComponentSlot } from '../components/builder/ComponentSlot';
import { PowerMeter } from '../components/builder/PowerMeter';
import { CompatibilityPanel } from '../components/builder/CompatibilityPanel';
import { ComponentSelectModal } from '../components/builder/ComponentSelectModal';
import { useBuild } from '../../store/BuildContext';
import { ComponentCategory, IComponent, SlotKey } from '../../types';
import { toast } from 'sonner';
import { cn } from '../components/ui/utils';

interface SlotConfig {
  key: SlotKey;
  category: ComponentCategory;
  label: string;
  icon: React.ReactNode;
}

const slotConfigs: SlotConfig[] = [
  { key: 'cpu', category: 'CPU', label: 'Processor (CPU)', icon: <Cpu className="size-5" /> },
  { key: 'mobo', category: 'MOBO', label: 'Motherboard', icon: <CircuitBoard className="size-5" /> },
  { key: 'ram', category: 'RAM', label: 'Memory (RAM)', icon: <MemoryStick className="size-5" /> },
  { key: 'gpu', category: 'GPU', label: 'Graphics Card (GPU)', icon: <Monitor className="size-5" /> },
  { key: 'psu', category: 'PSU', label: 'Power Supply (PSU)', icon: <Zap className="size-5" /> },
];

export function BuilderPage() {
  const {
    slots,
    buildName,
    setBuildName,
    addToSlot,
    removeFromSlot,
    clearBuild,
    totalCost,
    totalPowerDraw,
    powerAssessment,
    compatibilityIssues,
    errorCount,
    saveBuild,
  } = useBuild();

  const [modalCategory, setModalCategory] = useState<ComponentCategory | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);

  const activeCount = Object.values(slots).filter(Boolean).length;

  function openModal(category: ComponentCategory) {
    setModalCategory(category);
    setModalOpen(true);
  }

  function handleSelect(component: IComponent) {
    addToSlot(component);
    toast.success(`${component.brand} ${component.model} added to your build`, {
      description: `$${component.price.toFixed(2)} · ${component.tdp}W TDP`,
      duration: 2500,
    });
  }

  function handleRemove(slotKey: SlotKey) {
    removeFromSlot(slotKey);
    toast.info('Component removed from build');
  }

  function handleSave() {
    if (activeCount === 0) {
      toast.error('Add at least one component before saving');
      return;
    }
    saveBuild();
    setSaveSuccess(true);
    toast.success(`"${buildName}" saved successfully!`, {
      description: `${activeCount} components · $${totalCost.toFixed(2)}`,
    });
    setTimeout(() => setSaveSuccess(false), 2500);
  }

  function handleClear() {
    clearBuild();
    toast.info('Build cleared');
  }

  // Get compatibility error categories
  const errorCategories = new Set(
    compatibilityIssues
      .filter((i) => i.type === 'error')
      .map((i) => i.category)
      .filter(Boolean) as ComponentCategory[]
  );

  const currentSlotComponent = modalCategory
    ? slots[modalCategory.toLowerCase() as SlotKey] ?? null
    : null;

  return (
    <div className="p-6 flex gap-6 min-h-0">
      {/* Left: Build Slots */}
      <div className="flex-1 min-w-0 space-y-5">
        {/* Build Name */}
        <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Cpu className="size-4 text-blue-400" />
            </div>
            {isEditingName ? (
              <Input
                autoFocus
                value={buildName}
                onChange={(e) => setBuildName(e.target.value)}
                onBlur={() => setIsEditingName(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
                className="bg-slate-800 border-blue-500 text-white h-8 flex-1"
                style={{ fontSize: '14px', fontWeight: 600 }}
              />
            ) : (
              <h2
                className="text-white flex-1 cursor-pointer hover:text-blue-400 transition-colors"
                style={{ fontSize: '16px', fontWeight: 700 }}
                onClick={() => setIsEditingName(true)}
              >
                {buildName}
                <span className="text-slate-600 ml-2" style={{ fontSize: '11px', fontWeight: 400 }}>
                  (click to rename)
                </span>
              </h2>
            )}
            <div className="flex items-center gap-2">
              <span className={cn(
                'px-2 py-0.5 rounded-full border',
                activeCount === 5
                  ? 'bg-green-500/10 border-green-500/20 text-green-400'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              )} style={{ fontSize: '11px' }}>
                {activeCount}/5 slots
              </span>
            </div>
          </div>
        </div>

        {/* Slots */}
        <div className="space-y-3">
          <p className="text-slate-500 px-1" style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Component Selection
          </p>
          {slotConfigs.map(({ key, category, label, icon }) => (
            <ComponentSlot
              key={key}
              category={category}
              label={label}
              icon={icon}
              selected={slots[key]}
              hasCompatibilityError={errorCategories.has(category)}
              onSelect={() => openModal(category)}
              onRemove={() => handleRemove(key)}
            />
          ))}
        </div>

        {/* Build Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Button
            onClick={handleSave}
            className={cn(
              'flex-1 h-11',
              saveSuccess
                ? 'bg-green-600 hover:bg-green-500'
                : 'bg-blue-600 hover:bg-blue-500'
            )}
            disabled={activeCount === 0}
            style={{ fontSize: '13px' }}
          >
            {saveSuccess ? (
              <><Check className="size-4" /> Saved!</>
            ) : (
              <><Save className="size-4" /> Save Build</>
            )}
          </Button>
          <Button
            variant="outline"
            onClick={handleClear}
            className="border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-500/30 h-11 px-4"
            disabled={activeCount === 0}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>

      {/* Right: Summary Panel */}
      <div className="w-80 xl:w-96 space-y-4 flex-shrink-0">
        {/* Cost Summary */}
        <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="size-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400">
              <DollarSign className="size-4" />
            </div>
            <div>
              <p className="text-white" style={{ fontSize: '13px', fontWeight: 600 }}>Build Summary</p>
              <p className="text-slate-500" style={{ fontSize: '10px' }}>Cost breakdown</p>
            </div>
          </div>

          {/* Component cost list */}
          <div className="space-y-2 mb-3">
            {slotConfigs.map(({ key, label }) => {
              const comp = slots[key];
              return comp ? (
                <div key={key} className="flex items-center justify-between py-1">
                  <span className="text-slate-400" style={{ fontSize: '12px' }}>{label}</span>
                  <span className="text-slate-300" style={{ fontSize: '12px', fontWeight: 500 }}>
                    ${comp.price.toFixed(2)}
                  </span>
                </div>
              ) : null;
            })}
            {activeCount === 0 && (
              <p className="text-slate-700 text-center py-2" style={{ fontSize: '12px' }}>
                No components selected
              </p>
            )}
          </div>

          {activeCount > 0 && (
            <div className="pt-3 border-t border-slate-800">
              <div className="flex justify-between items-center">
                <span className="text-white" style={{ fontSize: '14px', fontWeight: 600 }}>Total Cost</span>
                <span className="text-green-400" style={{ fontSize: '20px', fontWeight: 800 }}>
                  ${totalCost.toFixed(2)}
                </span>
              </div>
              {totalPowerDraw > 0 && (
                <div className="flex justify-between items-center mt-1">
                  <span className="text-slate-500" style={{ fontSize: '11px' }}>Total TDP</span>
                  <span className="text-yellow-400" style={{ fontSize: '12px', fontWeight: 600 }}>
                    {totalPowerDraw}W
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Power Assessment */}
        <PowerMeter assessment={powerAssessment} />

        {/* Compatibility Panel */}
        <CompatibilityPanel issues={compatibilityIssues} />

        {/* Quick Tips */}
        <div className="bg-slate-900/50 rounded-xl border border-slate-800/50 p-4">
          <p className="text-slate-500 mb-2" style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Build Tips
          </p>
          <ul className="space-y-1.5">
            {[
              'Match CPU socket with Motherboard socket',
              'Ensure RAM type matches Motherboard support',
              'PSU should have 20% headroom over total TDP',
              'AMD Ryzen 7000+ requires DDR5 memory',
            ].map((tip, i) => (
              <li key={i} className="flex gap-2 text-slate-500" style={{ fontSize: '11px', lineHeight: 1.5 }}>
                <span className="text-blue-500 mt-0.5">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Component Select Modal */}
      <ComponentSelectModal
        open={modalOpen}
        category={modalCategory}
        currentSelection={currentSlotComponent}
        onSelect={handleSelect}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
