import React, { useState, useRef, useEffect } from 'react';
import { Bot, Sparkles, Trash2, FileText, ShieldAlert } from 'lucide-react';
import ChatMessage from '../components/ChatMessage';
import ChatInput from '../components/ChatInput';
import Disclaimer from '../components/Disclaimer';
import { sendChatMessage } from '../services/api';
import { useHealth } from '../context/HealthContext';

export default function AssistantPage() {
  const { currentReport, currentPrediction, chatHistory, setChatHistory } = useHealth();
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, loading]);

  // Initial welcome message if history is empty
  useEffect(() => {
    if (chatHistory.length === 0) {
      const initialMessage = {
        role: 'assistant',
        content:
          '### Hello! I am MediMind AI\n\nI am your intelligent health companion. I can help explain your medical lab reports, analyze risk factors, and answer health metric questions in clear language.\n\nHow can I help you understand your health today?',
        isFallback: false,
      };
      setChatHistory([initialMessage]);
    }
  }, []);

  const handleSendMessage = async (userText) => {
    const userMsg = { role: 'user', content: userText };
    const updatedHistory = [...chatHistory, userMsg];
    setChatHistory(updatedHistory);
    setLoading(true);

    // Build context object
    const contextObj = {
      extracted_report: currentReport ? { extracted_parameters: currentReport.extracted_parameters } : null,
      prediction_result: currentPrediction
        ? {
            risk_level: currentPrediction.risk_level,
            risk_probability: currentPrediction.risk_probability,
            calculated_bmi: currentPrediction.calculated_bmi,
            bmi_category: currentPrediction.bmi_category,
            contributing_factors: currentPrediction.contributing_factors,
          }
        : null,
    };

    try {
      const apiRes = await sendChatMessage(userText, updatedHistory, contextObj);
      const assistantMsg = {
        role: 'assistant',
        content: apiRes.reply,
        isFallback: apiRes.is_fallback,
      };
      setChatHistory((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat API error:', err);
      setChatHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I apologize, but I encountered a network error connecting to the assistant. Please try asking again.',
          isFallback: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    setChatHistory([]);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto flex flex-col h-[calc(100vh-140px)]">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-600/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              MediMind AI Assistant
              <span className="text-[10px] font-semibold bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-200">
                Gemini GenAI
              </span>
            </h1>
            <p className="text-xs text-slate-500">Conversational AI for educational health insights & explanations</p>
          </div>
        </div>

        <button
          onClick={handleClearHistory}
          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-100 transition-colors text-xs font-medium flex items-center gap-1"
          title="Clear chat history"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">Clear</span>
        </button>
      </div>

      {/* Context Badge */}
      {(currentReport || currentPrediction) && (
        <div className="p-3 rounded-2xl bg-slate-100/90 border border-slate-200 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="font-semibold text-slate-800">Attached Health Context:</span>
          </div>
          <div className="flex items-center gap-2">
            {currentReport && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-medium text-slate-700">
                <FileText className="w-3 h-3 text-teal-600" />
                Report: {currentReport.filename}
              </span>
            )}
            {currentPrediction && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-medium text-slate-700">
                <ShieldAlert className="w-3 h-3 text-indigo-600" />
                Risk: {currentPrediction.risk_level} ({Math.round(currentPrediction.risk_probability * 100)}%)
              </span>
            )}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <Disclaimer compact />

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-2">
        {chatHistory.map((msg, idx) => (
          <ChatMessage
            key={idx}
            role={msg.role}
            content={msg.content}
            isFallback={msg.isFallback}
          />
        ))}

        {loading && (
          <div className="flex gap-3 my-4 justify-start">
            <div className="w-9 h-9 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div className="px-5 py-4 rounded-3xl bg-white border border-slate-200 text-xs text-slate-500 font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping" />
              <span>MediMind AI is analyzing and writing explanation...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <div className="shrink-0 pt-2">
        <ChatInput onSendMessage={handleSendMessage} disabled={loading} />
      </div>

    </div>
  );
}
