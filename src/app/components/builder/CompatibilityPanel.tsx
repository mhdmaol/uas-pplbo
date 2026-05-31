import React from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, Info } from 'lucide-react';
import { CompatibilityIssue } from '../../../types';
import { cn } from '../ui/utils';

interface CompatibilityPanelProps {
  issues: CompatibilityIssue[];
}

export function CompatibilityPanel({ issues }: CompatibilityPanelProps) {
  const errors = issues.filter((i) => i.type === 'error');
  const warnings = issues.filter((i) => i.type === 'warning');
  const isValid = errors.length === 0;

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className={cn(
          'size-8 rounded-lg flex items-center justify-center',
          isValid ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
        )}>
          {isValid ? <ShieldCheck className="size-4" /> : <ShieldAlert className="size-4" />}
        </div>
        <div>
          <p className="text-white" style={{ fontSize: '13px', fontWeight: 600 }}>Compatibility Engine</p>
          <p className="text-slate-500" style={{ fontSize: '10px' }}>Automated validation checks</p>
        </div>
      </div>

      {/* Overall Status */}
      <div className={cn(
        'flex items-center gap-2 p-3 rounded-lg border mb-3',
        isValid
          ? 'bg-green-500/5 border-green-500/20'
          : 'bg-red-500/5 border-red-500/20'
      )}>
        {isValid ? (
          <>
            <ShieldCheck className="size-4 text-green-400 flex-shrink-0" />
            <div>
              <p className="text-green-400" style={{ fontSize: '12px', fontWeight: 600 }}>Build is Compatible</p>
              <p className="text-slate-500" style={{ fontSize: '10px' }}>All selected components are compatible</p>
            </div>
          </>
        ) : (
          <>
            <ShieldAlert className="size-4 text-red-400 flex-shrink-0" />
            <div>
              <p className="text-red-400" style={{ fontSize: '12px', fontWeight: 600 }}>
                {errors.length} {errors.length === 1 ? 'Issue' : 'Issues'} Detected
              </p>
              <p className="text-slate-500" style={{ fontSize: '10px' }}>Resolve errors before saving your build</p>
            </div>
          </>
        )}
      </div>

      {/* Issues List */}
      {issues.length === 0 ? (
        <div className="text-center py-3">
          <Info className="size-4 text-slate-600 mx-auto mb-1" />
          <p className="text-slate-600" style={{ fontSize: '11px' }}>Add components to see compatibility checks</p>
        </div>
      ) : (
        <div className="space-y-2">
          {errors.map((issue, i) => (
            <div
              key={`error-${i}`}
              className="flex gap-2.5 p-2.5 rounded-lg bg-red-500/5 border border-red-500/15"
            >
              <ShieldAlert className="size-3.5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                {issue.category && (
                  <span className="text-red-500/70 mr-1.5" style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    [{issue.category}]
                  </span>
                )}
                <span className="text-red-300" style={{ fontSize: '11px', lineHeight: 1.5 }}>
                  {issue.message}
                </span>
              </div>
            </div>
          ))}
          {warnings.map((issue, i) => (
            <div
              key={`warn-${i}`}
              className="flex gap-2.5 p-2.5 rounded-lg bg-yellow-500/5 border border-yellow-500/15"
            >
              <AlertTriangle className="size-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                {issue.category && (
                  <span className="text-yellow-500/70 mr-1.5" style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    [{issue.category}]
                  </span>
                )}
                <span className="text-yellow-300" style={{ fontSize: '11px', lineHeight: 1.5 }}>
                  {issue.message}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
