import React from 'react';
import { User, Cpu, FileText, Bot, Database, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import { useHealth } from '../context/HealthContext';

export default function ProfilePage() {
  const { apiHealth, refreshHealth } = useHealth();

  const services = apiHealth?.services || {};

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
          <User className="w-4 h-4" />
          <span>Settings & Diagnostics</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          System Architecture & Integration Diagnostics
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Verify backend ML model loaders, OCR service bindings, and Gemini GenAI configuration.
        </p>
      </div>

      <Disclaimer compact />

      {/* Profile Info Card */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white font-bold text-xl flex items-center justify-center shadow-md shadow-teal-600/20">
          MM
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-base">MediMind AI Educational User</h3>
          <p className="text-xs text-slate-500 mt-0.5">Semester Project Release — v1.0.0</p>
          <span className="inline-block mt-2 text-[10px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full border border-slate-200">
            Decision Support Sandbox
          </span>
        </div>
      </div>

      {/* Backend Integration Diagnostics Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">System Service Integration Status</h3>
          <button
            onClick={refreshHealth}
            className="text-xs font-semibold text-teal-600 hover:underline"
          >
            Refresh Diagnostics
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* OCR Service */}
          <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-teal-600" />
                OCR Engine
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Active
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm">
              {services.ocr?.engine || 'EasyOCR / PDF Parser'}
            </h4>
            <p className="text-xs text-slate-500">
              Parses raw report text into structured lab parameters via regular expression matching and OCR abstraction layer.
            </p>
          </div>

          {/* Neural Network Model */}
          <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-indigo-600" />
                Deep Learning Model
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Trained & Loaded
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm">
              {services.ml_prediction?.model || 'Artificial Neural Network'}
            </h4>
            <p className="text-xs text-slate-500">
              Evaluates input features through Dense &rarr; ReLU &rarr; Dropout layers trained on cardiometabolic health dataset.
            </p>
          </div>

          {/* Gemini GenAI Assistant */}
          <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-purple-600" />
                Generative AI Assistant
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                services.genai_assistant?.gemini_api_configured
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}>
                {services.genai_assistant?.mode || 'Development Fallback'}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm">
              {services.genai_assistant?.gemini_api_configured ? 'Google Gemini API' : 'GenAI Development Fallback'}
            </h4>
            <p className="text-xs text-slate-500">
              {services.genai_assistant?.gemini_api_configured
                ? 'Connected to Google Gemini for live conversational explanations.'
                : 'GEMINI_API_KEY not detected in .env. Resilient development fallback is active.'}
            </p>
          </div>

          {/* Database Layer */}
          <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Database className="w-4 h-4 text-blue-600" />
                Database Storage
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {services.database?.type || 'In-Memory Store'}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm">
              {services.database?.type || 'In-Memory Persistence'}
            </h4>
            <p className="text-xs text-slate-500">
              Stores report records and prediction history. Supports MongoDB URI connection or in-memory fallback.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
