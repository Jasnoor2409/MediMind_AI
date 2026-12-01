import React from 'react';
import { Loader2, HeartPulse } from 'lucide-react';

export default function LoadingState({ message = "Analyzing health parameters..." }) {
  return (
    <div className="p-12 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col items-center justify-center text-center">
      <div className="relative mb-4">
        <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
          <HeartPulse className="w-8 h-8 animate-pulse text-teal-600" />
        </div>
        <Loader2 className="w-16 h-16 text-teal-500 animate-spin absolute -top-1 -left-1 opacity-40" />
      </div>
      <h3 className="font-bold text-slate-900 text-base mb-1">{message}</h3>
      <p className="text-xs text-slate-500 max-w-xs">
        MediMind AI is processing structured data through Deep Neural Networks.
      </p>
    </div>
  );
}
