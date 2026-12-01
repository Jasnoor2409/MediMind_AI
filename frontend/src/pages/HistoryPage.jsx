import React, { useEffect, useState } from 'react';
import { History, FileText, ShieldAlert, Calendar, RefreshCw } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import { getReportHistory, getPredictionHistory } from '../services/api';

export default function HistoryPage() {
  const [reports, setReports] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const [rRes, pRes] = await Promise.all([getReportHistory(), getPredictionHistory()]);
      setReports(rRes.reports || []);
      setPredictions(pRes.predictions || []);
    } catch (err) {
      console.warn('History fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
            <History className="w-4 h-4" />
            <span>Activity Logs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Health History & Records
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Chronological record of uploaded medical reports and AI risk predictions.
          </p>
        </div>

        <button
          onClick={fetchHistory}
          className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-xs transition-colors"
          title="Refresh History"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Reports Section */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <FileText className="w-5 h-5 text-teal-600" />
          <span>Uploaded Lab Reports ({reports.length})</span>
        </h3>

        {reports.length === 0 ? (
          <EmptyState
            title="No Saved Medical Reports"
            description="Reports you upload in the Medical Report Analyzer will appear here."
            actionText="Upload Medical Report"
            actionLink="/report-analyzer"
          />
        ) : (
          <div className="space-y-3">
            {reports.map((item, idx) => (
              <div key={idx} className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{item.filename}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{item.summary}</p>
                  <span className="text-[11px] text-slate-400 mt-2 block font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {item.processed_at || item.created_at}
                  </span>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 shrink-0">
                  {item.extracted_parameters?.length || 0} Biomarkers
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Predictions Section */}
      <div className="space-y-4 pt-4 border-t border-slate-200/60">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-indigo-600" />
          <span>ANN Risk Assessment Records ({predictions.length})</span>
        </h3>

        {predictions.length === 0 ? (
          <EmptyState
            title="No Risk Assessment Records"
            description="Previous risk model predictions will be stored here."
            actionText="Assess Risk Now"
            actionLink="/risk-assessment"
          />
        ) : (
          <div className="space-y-3">
            {predictions.map((item, idx) => {
              const res = item.prediction_result || {};
              return (
                <div key={idx} className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{res.condition_name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Calculated BMI: {res.calculated_bmi} kg/m² ({res.bmi_category})</p>
                    <span className="text-[11px] text-slate-400 mt-2 block font-mono">
                      Date: {item.created_at}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-base font-extrabold text-slate-900">{Math.round((res.risk_probability || 0) * 100)}%</span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                      {res.risk_level}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
