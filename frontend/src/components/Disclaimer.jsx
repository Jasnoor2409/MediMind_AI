import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function Disclaimer({ text, compact = false }) {
  const defaultText =
    'MediMind AI is designed exclusively for educational and decision-support purposes. It is NOT a diagnostic tool and does NOT replace consultation with qualified healthcare professionals.';

  if (compact) {
    return (
      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/60 text-amber-800 text-xs font-medium">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
        <span>{text || defaultText}</span>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200/80 text-amber-900 text-sm flex gap-3 items-start shadow-sm">
      <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      <div>
        <h4 className="font-semibold text-amber-950 text-xs uppercase tracking-wider mb-1">
          Educational & Decision Support Notice
        </h4>
        <p className="text-amber-900/90 leading-relaxed text-xs sm:text-sm">
          {text || defaultText}
        </p>
      </div>
    </div>
  );
}
