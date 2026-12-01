import React, { useRef, useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { uploadMedicalReport, getSampleReport } from '../services/api';

export default function UploadZone({ onAnalysisComplete, onStartProcessing, onAnalysisError, externalError = null }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleFile = async (file) => {
    if (!file) return;
    setError(null);
    setUploading(true);
    if (onStartProcessing) onStartProcessing(file.name);

    try {
      const result = await uploadMedicalReport(file);
      if (onAnalysisComplete) onAnalysisComplete(result);
    } catch (err) {
      console.error('File upload error:', err);
      const errorMsg = err.response?.data?.detail || 'Failed to analyze report file.';
      setError(errorMsg);
      if (onAnalysisError) onAnalysisError(errorMsg);
    } finally {
      setUploading(false);
    }
  };

  const handleLoadSample = async () => {
    setError(null);
    setUploading(true);
    if (onStartProcessing) onStartProcessing('sample_blood_test.pdf');

    try {
      const sample = await getSampleReport();
      if (onAnalysisComplete) onAnalysisComplete(sample);
    } catch (err) {
      console.error('Sample report error:', err);
      const errorMsg = 'Could not load sample report.';
      setError(errorMsg);
      if (onAnalysisError) onAnalysisError(errorMsg);
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative cursor-pointer p-8 sm:p-12 rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center text-center ${
          dragActive
            ? 'border-teal-500 bg-teal-50/50 scale-[1.01]'
            : 'border-slate-300 hover:border-teal-400 bg-white shadow-sm hover:shadow-md'
        } ${uploading ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.bmp,.tiff"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (file) handleFile(file);
          }}
        />

        <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center mb-4 shadow-sm">
          <Upload className="w-8 h-8" />
        </div>

        <h3 className="text-lg font-bold text-slate-800">
          Upload Medical Lab Report
        </h3>
        <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4 leading-relaxed">
          Drag & drop your medical lab report (PDF, PNG, JPG) or click to browse.
          Parameters will be extracted automatically via OCR.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-slate-400 mb-6">
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">PDF</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">PNG</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">JPG</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">JPEG</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
          className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-all shadow-md shadow-slate-900/10"
        >
          Select File from Computer
        </button>
      </div>

      {/* Sample Report Loader */}
      <div className="mt-4 flex items-center justify-between p-3 rounded-2xl bg-slate-100/80 border border-slate-200 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <Sparkles className="w-4 h-4 text-teal-600" />
          <span>Don't have a medical report on hand?</span>
        </div>
        <button
          type="button"
          onClick={handleLoadSample}
          disabled={uploading}
          className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-all text-xs shadow-sm"
        >
          Try Sample Blood Report
        </button>
      </div>

      {(externalError || error) && (
        <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{externalError || error}</span>
        </div>
      )}
    </div>
  );
}
