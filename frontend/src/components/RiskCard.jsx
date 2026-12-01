import React from 'react';
import { ShieldAlert, Cpu, Sparkles } from 'lucide-react';

export default function RiskCard({ riskLevel, probability, conditionName, modelVersion, isDevMode }) {
  const getRiskStyle = (level) => {
    const l = (level || '').toLowerCase();
    if (l.includes('elevated') || l.includes('high')) {
      return {
        bg: 'from-rose-500/10 to-orange-500/10 border-rose-200 text-rose-800',
        meterBg: 'bg-gradient-to-r from-rose-500 to-red-600',
        badge: 'bg-rose-100 text-rose-800 border-rose-300',
        color: '#E11D48',
      };
    }
    if (l.includes('moderate')) {
      return {
        bg: 'from-amber-500/10 to-yellow-500/10 border-amber-200 text-amber-800',
        meterBg: 'bg-gradient-to-r from-amber-400 to-amber-600',
        badge: 'bg-amber-100 text-amber-800 border-amber-300',
        color: '#D97706',
      };
    }
    return {
      bg: 'from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-800',
      meterBg: 'bg-gradient-to-r from-emerald-400 to-teal-600',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      color: '#059669',
    };
  };

  const style = getRiskStyle(riskLevel);
  const probPercent = Math.round((probability || 0) * 100);

  return (
    <div className={`p-6 rounded-3xl bg-gradient-to-br ${style.bg} border shadow-sm flex flex-col justify-between`}>
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-teal-600" />
            Artificial Neural Network Assessment
          </span>
          <h3 className="text-xl font-bold text-slate-900 mt-1">{conditionName || 'Cardiometabolic Risk Assessment'}</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${style.badge}`}>
          {riskLevel || 'Low Risk'}
        </span>
      </div>

      <div className="my-6">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xs font-medium text-slate-600">Model Risk Probability Score</span>
          <span className="text-2xl font-extrabold text-slate-900">{probPercent}%</span>
        </div>
        <div className="w-full h-3 bg-slate-200/80 rounded-full overflow-hidden p-0.5">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${style.meterBg}`}
            style={{ width: `${Math.max(5, probPercent)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-200/60 pt-3">
        <span className="flex items-center gap-1 text-[11px] font-mono">
          Model: {modelVersion || 'ANN-v1.0'}
        </span>
        {isDevMode && (
          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200 font-medium">
            Development Mode
          </span>
        )}
      </div>
    </div>
  );
}
