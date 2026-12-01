import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, FileText, ShieldAlert, Bot, History, User, HeartPulse } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function Navbar() {
  const location = useLocation();
  const { apiHealth } = useHealth();

  const navItems = [
    { path: '/', label: 'Overview', icon: Activity },
    { path: '/report-analyzer', label: 'Report OCR', icon: FileText },
    { path: '/risk-assessment', label: 'ANN Risk Model', icon: ShieldAlert },
    { path: '/assistant', label: 'MediMind AI', icon: Bot },
    { path: '/history', label: 'History', icon: History },
    { path: '/profile', label: 'Settings', icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-slate-900 tracking-tight">MediMind <span className="text-teal-600">AI</span></span>
              <span className="text-[10px] uppercase font-semibold tracking-wider bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-200">Health Companion</span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">Understand Your Health. Empower Your Decisions.</p>
          </div>
        </Link>

        {/* Primary Top Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-teal-400' : 'text-slate-400'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* API Status Badge */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            <span className={`w-2 h-2 rounded-full ${apiHealth ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            <span>{apiHealth ? 'System Ready' : 'Connecting...'}</span>
          </div>
        </div>

      </div>

      {/* Mobile Navigation bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-100 bg-white px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-medium ${
                isActive ? 'text-teal-600 font-semibold' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
