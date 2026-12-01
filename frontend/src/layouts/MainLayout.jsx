import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Disclaimer from '../components/Disclaimer';
import { HeartPulse } from 'lucide-react';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
      <footer className="bg-white border-t border-slate-200/80 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Disclaimer compact />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-teal-600" />
              <span className="font-bold text-slate-800">MediMind AI</span>
              <span>— Understand Your Health. Empower Your Decisions.</span>
            </div>
            <p>© 2026 MediMind AI. Educational & Decision Support Project.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
