import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import UploadZone from '../components/UploadZone';
import ParameterTable from '../components/ParameterTable';
import LoadingState from '../components/LoadingState';
import Disclaimer from '../components/Disclaimer';
import { useHealth } from '../context/HealthContext';

export default function ReportAnalyzerPage() {
  const navigate = useNavigate();
  const { currentReport, setCurrentReport } = useHealth();
  const [processing, setProcessing] = useState(false);
  const [processingMsg, setProcessingMsg] = useState('Extracting parameters with OCR...');
  const [uploadError, setUploadError] = useState(null);

  const handleStartProcessing = (filename) => {
    setUploadError(null);
    setProcessing(true);
    setProcessingMsg(`Running OCR analysis on ${filename}...`);
  };

  const handleAnalysisComplete = (reportData) => {
    setProcessing(false);
    setUploadError(null);
    setCurrentReport(reportData);
  };

  const handleAnalysisError = (errorMsg) => {
    setProcessing(false);
    setCurrentReport(null);
    setUploadError(errorMsg);
  };

  const handleUpdateParameters = (updatedParams) => {
    if (currentReport) {
      setCurrentReport({
        ...currentReport,
        extracted_parameters: updatedParams,
      });
    }
  };

  const handleProceedToRisk = () => {
    navigate('/risk-assessment');
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
          <FileText className="w-4 h-4" />
          <span>Module 01 — Medical Report Analyzer</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Medical Report OCR & Parameter Structuring
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Upload any medical lab report (PDF, PNG, JPG). MediMind AI extracts key biomarkers into structured data.
        </p>
      </div>

      <Disclaimer compact />

      {/* Upload Zone or Loading State */}
      {processing ? (
        <LoadingState message={processingMsg} />
      ) : (
        <UploadZone
          onStartProcessing={handleStartProcessing}
          onAnalysisComplete={handleAnalysisComplete}
          onAnalysisError={handleAnalysisError}
          externalError={uploadError}
        />
      )}

      {/* Extracted Parameters Display */}
      {currentReport && !processing && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                  Report Processed: {currentReport.filename}
                </h4>
                <p className="text-[11px] text-slate-500">
                  {currentReport.summary}
                </p>
              </div>
            </div>
            {currentReport.is_demo_fallback && (
              <span className="text-[10px] bg-white text-teal-700 px-2.5 py-1 rounded-full font-semibold border border-teal-200 shrink-0">
                Sample Report
              </span>
            )}
          </div>

          <ParameterTable
            parameters={currentReport.extracted_parameters || []}
            onUpdateParameters={handleUpdateParameters}
          />

          {/* Action Bar */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setCurrentReport(null)}
              className="px-4 py-2.5 rounded-2xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50 transition-all"
            >
              Upload Another Report
            </button>
            <button
              onClick={handleProceedToRisk}
              className="px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-all shadow-md shadow-teal-600/20 flex items-center gap-2"
            >
              <span>Proceed to Disease Risk Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
