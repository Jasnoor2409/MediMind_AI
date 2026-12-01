import React, { useState } from 'react';
import { Edit2, Check, ArrowUpRight, ArrowDownRight, CheckCircle2 } from 'lucide-react';

export default function ParameterTable({ parameters = [], onUpdateParameters }) {
  const [editingIdx, setEditingIdx] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleStartEdit = (idx, currentVal) => {
    setEditingIdx(idx);
    setEditValue(currentVal);
  };

  const handleSaveEdit = (idx) => {
    const updated = [...parameters];
    const numVal = parseFloat(editValue);
    if (!isNaN(numVal)) {
      updated[idx].value = numVal;
      // Re-evaluate status simple check
      if (updated[idx].normal_max && numVal > updated[idx].normal_max) {
        updated[idx].status = 'High';
      } else if (updated[idx].normal_min && numVal < updated[idx].normal_min) {
        updated[idx].status = 'Low';
      } else {
        updated[idx].status = 'Normal';
      }
      if (onUpdateParameters) onUpdateParameters(updated);
    }
    setEditingIdx(null);
  };

  const getStatusBadge = (statusStr) => {
    const s = (statusStr || '').toLowerCase();
    if (s.includes('high') || s.includes('elevated')) {
      return 'bg-rose-50 text-rose-700 border-rose-200';
    }
    if (s.includes('low')) {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Extracted Medical Parameters</h3>
          <p className="text-xs text-slate-500">
            Structured from OCR analysis. Click any value to adjust prior to running risk prediction.
          </p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
          {parameters.length} Parameters Found
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50/80 text-slate-500 font-semibold text-[11px] uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th className="py-3.5 px-6">Biomarker / Test Name</th>
              <th className="py-3.5 px-4">Extracted Value</th>
              <th className="py-3.5 px-4">Reference Range</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-6 text-right">Edit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
            {parameters.map((param, idx) => (
              <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3.5 px-6 font-semibold text-slate-900">
                  {param.name}
                </td>
                <td className="py-3.5 px-4">
                  {editingIdx === idx ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        step="any"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-20 px-2 py-1 border border-teal-500 rounded-lg text-xs focus:outline-none"
                      />
                      <button
                        onClick={() => handleSaveEdit(idx)}
                        className="p-1 rounded-md bg-teal-600 text-white"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <span className="font-mono text-sm font-bold text-slate-900">
                      {param.value} <span className="text-xs font-normal text-slate-500">{param.unit}</span>
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4 text-slate-500 text-xs">
                  {param.reference_range || 'N/A'}
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getStatusBadge(
                      param.status
                    )}`}
                  >
                    {param.status}
                  </span>
                </td>
                <td className="py-3.5 px-6 text-right">
                  <button
                    onClick={() => handleStartEdit(idx, param.value)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 hover:bg-slate-100 transition-colors"
                    title="Edit parameter value"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
