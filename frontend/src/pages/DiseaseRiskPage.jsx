import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Sparkles, ArrowRight, HeartPulse, User, Activity, Flame } from 'lucide-react';
import LoadingState from '../components/LoadingState';
import Disclaimer from '../components/Disclaimer';
import { predictDiseaseRisk } from '../services/api';
import { useHealth } from '../context/HealthContext';

export default function DiseaseRiskPage() {
  const navigate = useNavigate();
  const { currentReport, setCurrentPrediction, getExtractedFormMetrics } = useHealth();

  const [formData, setFormData] = useState({
    age: 45,
    gender: 'male',
    height_cm: 172,
    weight_kg: 76,
    systolic_bp: 128,
    diastolic_bp: 82,
    fasting_glucose: 98,
    total_cholesterol: 185,
    hdl_cholesterol: 48,
    ldl_cholesterol: 110,
    heart_rate: 72,
    smoking_status: 'never',
    physical_activity: 'moderate',
    family_diabetes_history: false,
    family_heart_disease_history: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [autoFilled, setAutoFilled] = useState(false);

  // Calculate live BMI
  const heightM = (formData.height_cm || 170) / 100.0;
  const calculatedBmi = heightM > 0 ? (formData.weight_kg / (heightM * heightM)).toFixed(1) : '22.0';

  useEffect(() => {
    if (currentReport) {
      handleAutoFill();
    }
  }, [currentReport]);

  const handleAutoFill = () => {
    const extracted = getExtractedFormMetrics();
    setFormData(extracted);
    setAutoFilled(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? (value === '' ? '' : Number(value)) : value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await predictDiseaseRisk(formData);
      setCurrentPrediction(result);
      navigate('/prediction-results');
    } catch (err) {
      console.error('Prediction error:', err);
      setError('Failed to compute risk assessment with Artificial Neural Network model.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingState message="Running Artificial Neural Network (ANN) Risk Model..." />;
  }

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 mb-1">
          <ShieldAlert className="w-4 h-4" />
          <span>Module 02 — ANN Disease Risk Assessment</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Cardiometabolic Risk Assessment Form
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Enter biometric parameters or auto-fill directly from your extracted medical report.
        </p>
      </div>

      <Disclaimer compact />

      {/* Auto Fill Banner */}
      {currentReport && (
        <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-xs text-teal-900">
            <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
            <span>
              Extracted parameters available from <strong>{currentReport.filename}</strong>.
            </span>
          </div>
          <button
            type="button"
            onClick={handleAutoFill}
            className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-xs"
          >
            {autoFilled ? 'Re-Apply Report Data' : 'Auto-Fill from Report'}
          </button>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Personal & Body Measurements */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <User className="w-4 h-4 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">Personal & Body Measurements</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Age (Years)</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Height (cm)</label>
              <input
                type="number"
                name="height_cm"
                value={formData.height_cm}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Weight (kg)</label>
              <input
                type="number"
                name="weight_kg"
                value={formData.weight_kg}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-slate-500 bg-slate-50 p-3 rounded-xl">
            <span>Calculated Body Mass Index (BMI):</span>
            <span className="font-extrabold text-slate-900 text-sm">{calculatedBmi} kg/m²</span>
          </div>
        </div>

        {/* Section 2: Health Measurements */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Activity className="w-4 h-4 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">Health Biometric Measurements</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Fasting Glucose (mg/dL)</label>
              <input
                type="number"
                name="fasting_glucose"
                value={formData.fasting_glucose}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Systolic BP (mmHg)</label>
              <input
                type="number"
                name="systolic_bp"
                value={formData.systolic_bp}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Diastolic BP (mmHg)</label>
              <input
                type="number"
                name="diastolic_bp"
                value={formData.diastolic_bp}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Total Cholesterol (mg/dL)</label>
              <input
                type="number"
                name="total_cholesterol"
                value={formData.total_cholesterol}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">HDL Cholesterol (mg/dL)</label>
              <input
                type="number"
                name="hdl_cholesterol"
                value={formData.hdl_cholesterol}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">LDL Cholesterol (mg/dL)</label>
              <input
                type="number"
                name="ldl_cholesterol"
                value={formData.ldl_cholesterol}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Lifestyle & Medical History */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Flame className="w-4 h-4 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">Lifestyle & Family History</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Smoking History</label>
              <select
                name="smoking_status"
                value={formData.smoking_status}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              >
                <option value="never">Never Smoked</option>
                <option value="former">Former Smoker</option>
                <option value="current">Current Smoker</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Physical Activity Level</label>
              <select
                name="physical_activity"
                value={formData.physical_activity}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-500"
              >
                <option value="low">Low (Sedentary)</option>
                <option value="moderate">Moderate (1-3 days/week)</option>
                <option value="high">High (4+ days/week)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="family_diabetes_history"
                checked={formData.family_diabetes_history}
                onChange={handleChange}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
              <span>Family History of Diabetes</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="family_heart_disease_history"
                checked={formData.family_heart_disease_history}
                onChange={handleChange}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
              <span>Family History of Heart Disease</span>
            </label>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition-all shadow-md shadow-teal-600/20 flex items-center justify-center gap-2"
          >
            <span>Run Neural Network Risk Model</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </form>

    </div>
  );
}
