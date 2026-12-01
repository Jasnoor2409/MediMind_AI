import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getHealthStatus = async () => {
  const response = await API.get('/health');
  return response.data;
};

export const uploadMedicalReport = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await API.post('/reports/analyze', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getSampleReport = async () => {
  const response = await API.get('/reports/sample');
  return response.data;
};

export const getReportHistory = async () => {
  const response = await API.get('/reports/history');
  return response.data;
};

export const predictDiseaseRisk = async (metricsData) => {
  const response = await API.post('/prediction/predict', metricsData);
  return response.data;
};

export const getPredictionHistory = async () => {
  const response = await API.get('/prediction/history');
  return response.data;
};

export const sendChatMessage = async (message, history = [], context = null) => {
  const response = await API.post('/chat', {
    message,
    history,
    context,
  });
  return response.data;
};

export const getUserProfile = async () => {
  const response = await API.get('/user/profile');
  return response.data;
};

export default API;
