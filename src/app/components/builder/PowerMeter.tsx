import React from 'react';
import { Zap, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { PowerAssessment } from '../../../types';
import { cn } from '../ui/utils';

interface PowerMeterProps {
  assessment: PowerAssessment;
}

const statusConfig = {
  optimal: {
    label: 'Optimal',
    color: 'text-green-400',
    barColor: 'bg-green-500',
    glowColor: 'shadow-green-500/30',
    icon: <CheckCircle className="size-4" />,
    bgColor: 'bg-green-500/10 border-green-500/20',
  },
  warning: {
    label: 'High Load',
    color: 'text-yellow-400',
    barColor: 'bg-yellow-500',
    glowColor: 'shadow-yellow-500/30',
    icon: <AlertTriangle className="size-4" />,
    bgColor: 'bg-yellow-500/10 border-yellow-500/20',
  },
  insufficient: {
    label: 'Insufficient',
    color: 'text-red-400',
    barColor: 'bg-red-500',
    glowColor: 'shadow-red-500/30',
    icon: <XCircle className="size-4" />,
    bgColor: 'bg-red-500/10 border-red-500/20',
  },
  no_psu: {
    label: 'No PSU Selected',
    color: 'text-slate-400',
    barColor: 'bg-slate-600',
    glowColor: '',
    icon: <Zap className="size-4" />,
    bgColor: 'bg-slate-800 border-slate-700',
  },
};

export function PowerMeter({ assessment }: PowerMeterProps) {
  const config = statusConfig[assessment.status];
  const utilization = Math.min(assessment.utilizationPercent, 100);

  // Gradient segments for the bar
  const segments = [
    { threshold: 60, color: 'bg-green-500' },
    { threshold: 80, color: 'bg-yellow-500' },
    { threshold: 100, color: 'bg-red-500' },
  ];

  const barColor =
    utilization <= 60
      ? 'bg-green-500'
      : utilization <= 80
      ? 'bg-yellow-500'
      : 'bg-red-500';

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400">
            <Zap className="size-4" />
          </div>
          <div>
            <p className="text-white" style={{ fontSize: '13px', fontWeight: 600 }}>Power Assessment</p>
            <p className="text-slate-500" style={{ fontSize: '10px' }}>Real-time TDP calculation</p>
          </div>
        </div>
        <div className={cn('flex items-center gap-1.5 px-2 py-1 rounded-lg border', config.bgColor, config.color)} style={{ fontSize: '11px', fontWeight: 600 }}>
          {config.icon}
          {config.label}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <p className="text-slate-500 mb-1" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Total Draw</p>
          <p className="text-white" style={{ fontSize: '18px', fontWeight: 700 }}>
            {assessment.totalTdp}
            <span className="text-slate-500 ml-1" style={{ fontSize: '12px', fontWeight: 400 }}>W</span>
          </p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <p className="text-slate-500 mb-1" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>PSU Capacity</p>
          <p className="text-white" style={{ fontSize: '18px', fontWeight: 700 }}>
            {assessment.psuWattage > 0 ? assessment.psuWattage : '—'}
            {assessment.psuWattage > 0 && (
              <span className="text-slate-500 ml-1" style={{ fontSize: '12px', fontWeight: 400 }}>W</span>
            )}
          </p>
        </div>
      </div>

      {/* Utilization Bar */}
      <div>
        <div className="flex justify-between mb-1.5">
          <span className="text-slate-500" style={{ fontSize: '11px' }}>Utilization</span>
          <span className={cn('font-semibold', config.color)} style={{ fontSize: '11px' }}>
            {assessment.status === 'no_psu' ? 'N/A' : `${utilization.toFixed(0)}%`}
          </span>
        </div>
        <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full transition-all duration-700', barColor)}
            style={{ width: `${assessment.status === 'no_psu' ? 0 : utilization}%` }}
          />
        </div>
        {/* Threshold markers */}
        <div className="relative flex mt-1">
          <div className="absolute left-[60%] flex flex-col items-center" style={{ transform: 'translateX(-50%)' }}>
            <div className="h-1.5 w-px bg-slate-700" />
            <span className="text-slate-600" style={{ fontSize: '9px' }}>60%</span>
          </div>
          <div className="absolute left-[80%] flex flex-col items-center" style={{ transform: 'translateX(-50%)' }}>
            <div className="h-1.5 w-px bg-slate-700" />
            <span className="text-slate-600" style={{ fontSize: '9px' }}>80%</span>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      {assessment.status === 'insufficient' && (
        <div className="mt-3 p-2.5 rounded-lg bg-red-500/5 border border-red-500/20">
          <p className="text-red-400" style={{ fontSize: '11px' }}>
            ⚡ Requires at least {Math.ceil(assessment.totalTdp * 1.2 / 50) * 50}W PSU (20% headroom)
          </p>
        </div>
      )}
      {assessment.status === 'no_psu' && assessment.totalTdp > 0 && (
        <div className="mt-3 p-2.5 rounded-lg bg-blue-500/5 border border-blue-500/20">
          <p className="text-blue-400" style={{ fontSize: '11px' }}>
            💡 Recommended PSU: {Math.ceil(assessment.totalTdp * 1.2 / 50) * 50}W minimum
          </p>
        </div>
      )}
    </div>
  );
}
