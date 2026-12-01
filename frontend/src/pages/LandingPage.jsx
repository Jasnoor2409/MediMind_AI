import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ShieldAlert, Bot, ArrowRight, Activity, CheckCircle2, Sparkles } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import { useHealth } from '../context/HealthContext';

export default function LandingPage() {
  const { currentReport, currentPrediction } = useHealth();

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white p-8 sm:p-14 shadow-xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
        
        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>Intelligent Health Companion</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Welcome to <span className="text-teal-400">MediMind AI</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
            Understand your health with AI-powered insights. Combine medical report OCR extraction, deep neural network risk assessment, and conversational Generative AI.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/report-analyzer"
              className="px-6 py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-teal-500/25 flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Analyze Medical Report
            </Link>

            <Link
              to="/risk-assessment"
              className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4 text-teal-400" />
              Check Health Risk
            </Link>

            <Link
              to="/assistant"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm backdrop-blur-md transition-all flex items-center gap-2"
            >
              <Bot className="w-4 h-4 text-teal-300" />
              Ask MediMind AI
            </Link>
          </div>
        </div>
      </section>

      {/* Safety & Educational Disclaimer */}
      <Disclaimer />

      {/* Integrated Flow Diagram */}
      <section className="space-y-4">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">One Integrated Health Companion</h2>
          <p className="text-xs text-slate-500 mt-1">
            Three unified AI capabilities working together seamlessly for decision support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          
          {/* Step 1 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 font-bold text-sm flex items-center justify-center mb-3 border border-teal-100">
                01
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Report Upload & OCR</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Extract lab test parameters automatically from PDFs or image scans.
              </p>
            </div>
            <Link to="/report-analyzer" className="mt-4 text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">
              Start OCR <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 font-bold text-sm flex items-center justify-center mb-3 border border-emerald-100">
                02
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Parameter Structuring</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Parse glucose, lipids, and blood pressure into clean structured data.
              </p>
            </div>
            <span className="mt-4 text-xs font-medium text-slate-400">Automatic Pipeline</span>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 font-bold text-sm flex items-center justify-center mb-3 border border-indigo-100">
                03
              </div>
              <h3 className="font-bold text-slate-900 text-sm">ANN Risk Prediction</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Evaluate cardiometabolic risk probability with Artificial Neural Networks.
              </p>
            </div>
            <Link to="/risk-assessment" className="mt-4 text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              Run Model <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 font-bold text-sm flex items-center justify-center mb-3 border border-purple-100">
                04
              </div>
              <h3 className="font-bold text-slate-900 text-sm">GenAI Explanation</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Receive plain-language explanations and Q&A powered by Google Gemini.
              </p>
            </div>
            <Link to="/assistant" className="mt-4 text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1">
              Ask Assistant <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* Quick Summary / Status Banner */}
      <section className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
            <Activity className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Current Session Activity</h4>
            <p className="text-xs text-slate-500">
              {currentReport
                ? `Latest report: ${currentReport.filename} (${currentReport.extracted_parameters?.length || 0} parameters parsed)`
                : 'No report uploaded yet in this session.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {currentReport ? (
            <Link
              to="/report-analyzer"
              className="px-4 py-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold hover:bg-teal-100 transition-colors"
            >
              View Extracted Parameters
            </Link>
          ) : (
            <Link
              to="/report-analyzer"
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              Upload First Report
            </Link>
          )}
        </div>
      </section>

    </div>
  );
}
