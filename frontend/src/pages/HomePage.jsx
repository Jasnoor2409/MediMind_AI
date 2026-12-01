import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, FileText, ShieldAlert, Bot, ArrowRight, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import RiskCard from '../components/RiskCard';
import EmptyState from '../components/EmptyState';
import { useHealth } from '../context/HealthContext';

export default function HomePage() {
  const { currentReport, currentPrediction } = useHealth();

  const sampleMetrics = currentReport?.extracted_parameters || [
    { name: 'Fasting Glucose', value: 142.0, unit: 'mg/dL', status: 'High', reference_range: '70 - 99 mg/dL', category: 'Metabolic' },
    { name: 'HbA1c', value: 6.8, unit: '%', status: 'Elevated', reference_range: '4.0 - 5.6 %', category: 'Metabolic' },
    { name: 'Total Cholesterol', value: 215.0, unit: 'mg/dL', status: 'High', reference_range: '< 200 mg/dL', category: 'Lipids' },
    { name: 'Systolic BP', value: 134.0, unit: 'mmHg', status: 'Elevated', reference_range: '90 - 120 mmHg', category: 'Cardiovascular' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Health Overview</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Executive summary of your medical reports, ANN risk assessments, and GenAI health insights.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/report-analyzer"
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            Analyze Report
          </Link>
          <Link
            to="/risk-assessment"
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <ShieldAlert className="w-4 h-4 text-teal-400" />
            Assess Risk
          </Link>
        </div>
      </div>

      {/* Top Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Latest Report Summary */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Latest Report</span>
              <FileText className="w-4 h-4 text-teal-600" />
            </div>
            {currentReport ? (
              <div>
                <h3 className="font-bold text-slate-900 text-base">{currentReport.filename}</h3>
                <p className="text-xs text-slate-500 mt-1">Processed: {currentReport.processed_at}</p>
                <div className="mt-4 p-3 rounded-2xl bg-teal-50/60 border border-teal-100 text-xs text-teal-900">
                  <span className="font-semibold">{currentReport.extracted_parameters?.length || 0} Biomarkers</span> extracted successfully via EasyOCR pipeline.
                </div>
              </div>
            ) : (
              <div className="py-2">
                <p className="text-xs text-slate-500">No report uploaded in current session.</p>
                <Link to="/report-analyzer" className="mt-3 inline-block text-xs font-bold text-teal-600 hover:underline">
                  + Upload Report
                </Link>
              </div>
            )}
          </div>

          <Link to="/report-analyzer" className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-700 hover:text-teal-600 flex items-center justify-between">
            <span>View All Parameters</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Latest Risk Assessment */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Latest Risk Prediction</span>
              <ShieldAlert className="w-4 h-4 text-indigo-600" />
            </div>
            {currentPrediction ? (
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold text-slate-900">{Math.round(currentPrediction.risk_probability * 100)}%</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                    {currentPrediction.risk_level}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{currentPrediction.condition_name}</p>
                <p className="text-[11px] text-slate-400 mt-2">BMI: {currentPrediction.calculated_bmi} kg/m² ({currentPrediction.bmi_category})</p>
              </div>
            ) : (
              <div className="py-2">
                <p className="text-xs text-slate-500">No neural network risk prediction performed yet.</p>
                <Link to="/risk-assessment" className="mt-3 inline-block text-xs font-bold text-indigo-600 hover:underline">
                  + Run Risk Checker
                </Link>
              </div>
            )}
          </div>

          <Link to="/prediction-results" className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-700 hover:text-indigo-600 flex items-center justify-between">
            <span>Detailed Model Results</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* GenAI Insight Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-900 to-slate-900 text-white shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">MediMind AI Companion</span>
              <Bot className="w-4 h-4 text-teal-400" />
            </div>
            <h3 className="font-bold text-base text-white">Ask Anything About Your Health</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Get educational explanations of your lab results and risk factors powered by Google Gemini.
            </p>
          </div>

          <Link
            to="/assistant"
            className="mt-6 px-4 py-2.5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all text-center shadow-md shadow-teal-500/20"
          >
            Launch Chat Assistant
          </Link>
        </div>

      </div>

      {/* Key Biometric Parameters Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Key Health Biomarkers</h3>
            <p className="text-xs text-slate-500">Key metrics from your latest medical report analysis.</p>
          </div>
          <Link to="/report-analyzer" className="text-xs font-semibold text-teal-600 hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sampleMetrics.slice(0, 4).map((metric, idx) => (
            <MetricCard
              key={idx}
              name={metric.name}
              value={metric.value}
              unit={metric.unit}
              status={metric.status}
              referenceRange={metric.reference_range}
              category={metric.category}
            />
          ))}
        </div>
      </section>

    </div>
  );
}
