import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, Bot, ArrowRight, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import RiskCard from '../components/RiskCard';
import Disclaimer from '../components/Disclaimer';
import EmptyState from '../components/EmptyState';
import { useHealth } from '../context/HealthContext';

export default function PredictionResultsPage() {
  const navigate = useNavigate();
  const { currentPrediction } = useHealth();

  if (!currentPrediction) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <EmptyState
          title="No Risk Assessment Result Available"
          description="Please complete the Disease Risk Assessment form first to view your Artificial Neural Network prediction results."
          actionText="Run Risk Assessment"
          actionLink="/risk-assessment"
        />
      </div>
    );
  }

  const handleExplainWithAI = () => {
    navigate('/assistant');
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
            <ShieldAlert className="w-4 h-4" />
            <span>ANN Prediction Output</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Disease Risk Prediction Results
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Calculated by Artificial Neural Network model based on your biometric parameters.
          </p>
        </div>

        <button
          onClick={handleExplainWithAI}
          className="px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition-all flex items-center gap-2"
        >
          <Bot className="w-4 h-4" />
          <span>Explain with MediMind AI</span>
        </button>
      </div>

      <Disclaimer text={currentPrediction.disclaimer} />

      {/* Primary Risk Gauge Card */}
      <RiskCard
        riskLevel={currentPrediction.risk_level}
        probability={currentPrediction.risk_probability}
        conditionName={currentPrediction.condition_name}
        modelVersion={currentPrediction.model_version}
        isDevMode={currentPrediction.is_development_mode}
      />

      {/* Model Summary Explanation */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
        <h3 className="font-bold text-slate-900 text-sm">Model Explanation Summary</h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {currentPrediction.summary_explanation}
        </p>
      </div>

      {/* Major Contributing Risk Factors */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-sm">Key Contributing Factors</h3>
        
        <div className="space-y-3">
          {currentPrediction.contributing_factors?.map((factor, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60 flex items-start gap-3">
              {factor.impact.includes('Protective') ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{factor.factor_name}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    factor.impact.includes('Protective')
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {factor.impact}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{factor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Next Actions */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
        <h3 className="font-bold text-slate-900 text-sm">Recommended Next Actions</h3>
        <ul className="space-y-2">
          {currentPrediction.recommendations?.map((rec, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-teal-50 border border-teal-200">
        <div className="flex items-center gap-3">
          <Bot className="w-8 h-8 text-teal-600 shrink-0" />
          <div>
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Have questions about these results?</h4>
            <p className="text-xs text-slate-600">MediMind AI can explain what these markers mean for your overall health.</p>
          </div>
        </div>

        <button
          onClick={handleExplainWithAI}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 shrink-0"
        >
          <span>Ask MediMind AI</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
