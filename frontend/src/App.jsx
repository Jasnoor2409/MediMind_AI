import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HealthProvider } from './context/HealthContext';
import MainLayout from './layouts/MainLayout';

import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import ReportAnalyzerPage from './pages/ReportAnalyzerPage';
import DiseaseRiskPage from './pages/DiseaseRiskPage';
import PredictionResultsPage from './pages/PredictionResultsPage';
import AssistantPage from './pages/AssistantPage';
import HistoryPage from './pages/HistoryPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <HealthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="overview" element={<HomePage />} />
            <Route path="report-analyzer" element={<ReportAnalyzerPage />} />
            <Route path="risk-assessment" element={<DiseaseRiskPage />} />
            <Route path="prediction-results" element={<PredictionResultsPage />} />
            <Route path="assistant" element={<AssistantPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HealthProvider>
  );
}
