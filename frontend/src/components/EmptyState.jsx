import React from 'react';
import { FileQuestion, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmptyState({ title, description, actionText, actionLink }) {
  return (
    <div className="p-10 rounded-3xl bg-slate-50/70 border border-slate-200/70 flex flex-col items-center justify-center text-center">
      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3 shadow-xs">
        <FileQuestion className="w-6 h-6" />
      </div>
      <h4 className="font-bold text-slate-800 text-sm">{title || 'No Activity Found'}</h4>
      <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
        {description || 'No report or risk assessment has been performed yet.'}
      </p>
      {actionLink && actionText && (
        <Link
          to={actionLink}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          {actionText}
        </Link>
      )}
    </div>
  );
}
