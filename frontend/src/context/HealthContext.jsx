import React, { createContext, useContext, useState, useEffect } from 'react';
import { getHealthStatus } from '../services/api';

const HealthContext = createContext();

export const HealthProvider = ({ children }) => {
  const [currentReport, setCurrentReport] = useState(null);
  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [apiHealth, setApiHealth] = useState(null);
  const [loadingHealth, setLoadingHealth] = useState(true);

  const fetchHealth = async () => {
    try {
      const data = await getHealthStatus();
      setApiHealth(data);
    } catch (err) {
      console.warn('API health check failed:', err);
    } finally {
      setLoadingHealth(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  // Helper to map extracted OCR report parameters to disease risk assessment form
  const getExtractedFormMetrics = () => {
    const defaults = {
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
    };

    if (!currentReport || !currentReport.extracted_parameters) {
      return defaults;
    }

    const params = currentReport.extracted_parameters;
    const findVal = (nameKeyword) => {
      const p = params.find(item => item.name.toLowerCase().includes(nameKeyword.toLowerCase()));
      return p ? p.value : null;
    };

    const g = findVal('glucose');
    const sys = findVal('systolic');
    const dia = findVal('diastolic');
    const chol = findVal('total cholesterol') || findVal('cholesterol');
    const hdl = findVal('hdl');
    const ldl = findVal('ldl');

    return {
      ...defaults,
      fasting_glucose: g !== null ? g : defaults.fasting_glucose,
      systolic_bp: sys !== null ? sys : defaults.systolic_bp,
      diastolic_bp: dia !== null ? dia : defaults.diastolic_bp,
      total_cholesterol: chol !== null ? chol : defaults.total_cholesterol,
      hdl_cholesterol: hdl !== null ? hdl : defaults.hdl_cholesterol,
      ldl_cholesterol: ldl !== null ? ldl : defaults.ldl_cholesterol,
    };
  };

  return (
    <HealthContext.Provider
      value={{
        currentReport,
        setCurrentReport,
        currentPrediction,
        setCurrentPrediction,
        chatHistory,
        setChatHistory,
        apiHealth,
        loadingHealth,
        refreshHealth: fetchHealth,
        getExtractedFormMetrics,
      }}
    >
      {children}
    </HealthContext.Provider>
  );
};

export const useHealth = () => useContext(HealthContext);
