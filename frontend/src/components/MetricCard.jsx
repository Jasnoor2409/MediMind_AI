import React from 'react';
import { Activity, ArrowUpRight, ArrowDownRight, CheckCircle2 } from 'lucide-react';

export default function MetricCard({ name, value, unit, status, referenceRange, category }) {
  const getStatusBadge = (statusStr) => {
    const s = (statusStr || '').toLowerCase();
    if (s.includes('high') || s.includes('elevated')) {
      return {
        bg: 'bg-rose-50 text-rose-700 border-rose-200',
        icon: ArrowUpRight,
        label: statusStr || 'High',
      };
    }
    if (s.includes('low')) {
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-200',
        icon: ArrowDownRight,
        label: statusStr || 'Low',
      };
    }
    return {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: CheckCircle2,
      label: statusStr || 'Normal',
    };
  };

  const badge = getStatusBadge(status);
  const StatusIcon = badge.icon;

  return (
    <div className="p-4 bg-white rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-0.5">
            {category || 'Biomarker'}
          </span>
          <h4 className="font-semibold text-slate-800 text-sm leading-tight">{name}</h4>
        </div>
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badge.bg}`}
        >
          <StatusIcon className="w-3 h-3" />
          {badge.label}
        </span>
      </div>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-2xl font-bold text-slate-900 tracking-tight">{value}</span>
        <span className="text-xs font-medium text-slate-500">{unit}</span>
      </div>

      {referenceRange && (
        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span>Normal Ref:</span>
          <span className="font-medium text-slate-600">{referenceRange}</span>
        </div>
      )}
    </div>
  );
}
