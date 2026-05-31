import React, { useState } from 'react';
import {
  BookMarked,
  Trash2,
  Edit3,
  Cpu,
  CircuitBoard,
  MemoryStick,
  Zap,
  Monitor,
  DollarSign,
  Calendar,
  ChevronDown,
  ChevronUp,
  Play,
  Copy,
  Check,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useBuild } from '../../store/BuildContext';
import { ISavedBuild, ComponentCategory, CPUSpec, MotherboardSpec, RAMSpec, PSUSpec, GPUSpec, IComponent } from '../../types';
import { PCBuild } from '../../models/PCBuild';
import { ComponentFactory } from '../../models/ComponentFactory';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { cn } from '../components/ui/utils';

const categoryIcons: Record<ComponentCategory, React.ReactNode> = {
  CPU: <Cpu className="size-3.5" />,
  MOBO: <CircuitBoard className="size-3.5" />,
  RAM: <MemoryStick className="size-3.5" />,
  GPU: <Monitor className="size-3.5" />,
  PSU: <Zap className="size-3.5" />,
};

const categoryColors: Record<ComponentCategory, string> = {
  CPU: 'text-blue-400 bg-blue-500/10',
  MOBO: 'text-purple-400 bg-purple-500/10',
  RAM: 'text-cyan-400 bg-cyan-500/10',
  GPU: 'text-pink-400 bg-pink-500/10',
  PSU: 'text-orange-400 bg-orange-500/10',
};

function getComponentSubtitle(component: IComponent): string {
  const spec = component.specifications;
  switch (component.category) {
    case 'CPU': return `${(spec as CPUSpec).socketType} · ${(spec as CPUSpec).coreCount} Cores`;
    case 'MOBO': return `${(spec as MotherboardSpec).chipset} · ${(spec as MotherboardSpec).formFactor}`;
    case 'RAM': return `${(spec as RAMSpec).memoryType} · ${(spec as RAMSpec).capacityGB}GB`;
    case 'PSU': return `${(spec as PSUSpec).wattage}W · ${(spec as PSUSpec).efficiencyRating}`;
    case 'GPU': return `${(spec as GPUSpec).vramGB}GB ${(spec as GPUSpec).memoryType}`;
    default: return '';
  }
}

function validateSavedBuild(build: ISavedBuild): { errorCount: number; warningCount: number } {
  const pcBuild = new PCBuild(build.id, build.userId, build.name);
  build.items.forEach((item) => {
    const instance = ComponentFactory.create(item.component);
    pcBuild.addComponent(instance);
  });
  const issues = pcBuild.validateBuild();
  return {
    errorCount: issues.filter((i) => i.type === 'error').length,
    warningCount: issues.filter((i) => i.type === 'warning').length,
  };
}

function BuildCard({ build }: { build: ISavedBuild }) {
  const { loadBuild, deleteBuild, updateBuildName } = useBuild();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(build.name);
  const [copied, setCopied] = useState(false);

  const totalCost = build.items.reduce((s, i) => s + i.component.price, 0);
  const totalTdp = build.items.reduce((s, i) => s + i.component.tdp, 0);
  const validation = validateSavedBuild(build);

  function handleLoad() {
    loadBuild(build);
    navigate('/builder');
    toast.success(`"${build.name}" loaded into PC Builder`);
  }

  function handleDelete() {
    deleteBuild(build.id);
    toast.info(`"${build.name}" deleted`);
  }

  function handleSaveName() {
    if (editName.trim()) {
      updateBuildName(build.id, editName.trim());
      toast.success('Build name updated');
    }
    setIsEditing(false);
  }

  function handleCopyId() {
    navigator.clipboard.writeText(build.id).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden transition-all hover:border-slate-700">
      {/* Header */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
            <BookMarked className="size-5 text-white" />
          </div>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="flex gap-2 mb-1">
                <Input
                  autoFocus
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                  className="bg-slate-800 border-blue-500 text-white h-7 flex-1"
                  style={{ fontSize: '13px' }}
                />
                <Button size="sm" onClick={handleSaveName} className="bg-blue-600 hover:bg-blue-500 h-7 px-2">
                  <Check className="size-3.5" />
                </Button>
              </div>
            ) : (
              <p className="text-white" style={{ fontSize: '14px', fontWeight: 700 }}>{build.name}</p>
            )}
            <div className="flex items-center gap-2 mt-0.5">
              <Calendar className="size-3 text-slate-600" />
              <span className="text-slate-500" style={{ fontSize: '11px' }}>
                {new Date(build.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'short', day: 'numeric'
                })}
              </span>
              <span className="text-slate-700">·</span>
              <span className="text-slate-500" style={{ fontSize: '11px' }}>
                {build.items.length} components
              </span>
            </div>
          </div>

          {/* Status badges */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {validation.errorCount > 0 ? (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400" style={{ fontSize: '10px' }}>
                <AlertCircle className="size-2.5" />
                {validation.errorCount} error{validation.errorCount > 1 ? 's' : ''}
              </span>
            ) : (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400" style={{ fontSize: '10px' }}>
                <ShieldCheck className="size-2.5" />
                Valid
              </span>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mt-3">
          <div className="bg-slate-800/50 rounded-lg p-2.5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <DollarSign className="size-3 text-green-400" />
              <span className="text-slate-500" style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Cost</span>
            </div>
            <p className="text-green-400" style={{ fontSize: '14px', fontWeight: 700 }}>
              ${totalCost.toFixed(0)}
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-2.5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <Zap className="size-3 text-yellow-400" />
              <span className="text-slate-500" style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Power</span>
            </div>
            <p className="text-yellow-400" style={{ fontSize: '14px', fontWeight: 700 }}>
              {totalTdp}W
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-2.5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <Cpu className="size-3 text-blue-400" />
              <span className="text-slate-500" style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Slots</span>
            </div>
            <p className="text-blue-400" style={{ fontSize: '14px', fontWeight: 700 }}>
              {build.items.length}/5
            </p>
          </div>
        </div>
      </div>

      {/* Expandable component list */}
      {expanded && (
        <div className="px-4 pb-4 space-y-2">
          <div className="h-px bg-slate-800 my-1" />
          {build.items.map((item) => (
            <div key={item.componentId} className="flex items-center gap-3">
              <div className={cn(
                'size-7 rounded-lg flex items-center justify-center flex-shrink-0',
                categoryColors[item.component.category]
              )}>
                {categoryIcons[item.component.category]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-300 truncate" style={{ fontSize: '12px', fontWeight: 500 }}>
                  {item.component.brand} {item.component.model}
                </p>
                <p className="text-slate-600 truncate" style={{ fontSize: '10px' }}>
                  {getComponentSubtitle(item.component)}
                </p>
              </div>
              <span className="text-slate-400 flex-shrink-0" style={{ fontSize: '12px' }}>
                ${item.component.price.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3 border-t border-slate-800 flex items-center gap-2">
        <Button
          size="sm"
          onClick={handleLoad}
          className="flex-1 bg-blue-600 hover:bg-blue-500 h-8"
          style={{ fontSize: '12px' }}
        >
          <Play className="size-3.5" />
          Load Build
        </Button>
        <button
          onClick={() => setExpanded(!expanded)}
          className="h-8 px-3 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-all flex items-center gap-1.5 border border-slate-700"
          style={{ fontSize: '12px' }}
        >
          {expanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
          Details
        </button>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="h-8 w-8 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-500 hover:text-slate-300 transition-all flex items-center justify-center border border-slate-700"
        >
          <Edit3 className="size-3.5" />
        </button>
        <button
          onClick={handleDelete}
          className="h-8 w-8 rounded-md bg-slate-800 hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-all flex items-center justify-center border border-slate-700 hover:border-red-500/30"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

export function SavedBuildsPage() {
  const { savedBuilds } = useBuild();
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-5">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-500" style={{ fontSize: '12px' }}>
            {savedBuilds.length} build{savedBuilds.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        <Button
          onClick={() => navigate('/builder')}
          className="bg-blue-600 hover:bg-blue-500 text-white h-9"
          style={{ fontSize: '13px' }}
        >
          <Cpu className="size-4" />
          New Build
        </Button>
      </div>

      {/* Builds Grid */}
      {savedBuilds.length === 0 ? (
        <div className="text-center py-24">
          <BookMarked className="size-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-slate-400 mb-2" style={{ fontSize: '16px', fontWeight: 600 }}>
            No saved builds yet
          </h3>
          <p className="text-slate-600 mb-6" style={{ fontSize: '13px' }}>
            Start building your dream PC and save it here
          </p>
          <Button
            onClick={() => navigate('/builder')}
            className="bg-blue-600 hover:bg-blue-500 text-white"
            style={{ fontSize: '13px' }}
          >
            <Cpu className="size-4" />
            Start Building
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {savedBuilds.map((build) => (
            <BuildCard key={build.id} build={build} />
          ))}
        </div>
      )}
    </div>
  );
}
