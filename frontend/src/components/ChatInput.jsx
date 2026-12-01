import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';

export default function ChatInput({ onSendMessage, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || disabled) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const suggestions = [
    'Explain my glucose reading in simple terms',
    'Why did the model give me an elevated risk score?',
    'What dietary changes reduce total cholesterol?',
    'What specific questions should I ask my doctor?'
  ];

  return (
    <div className="w-full">
      {/* Quick Suggestion Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-1 no-scrollbar">
        <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
        {suggestions.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            disabled={disabled}
            onClick={() => onSendMessage(prompt)}
            className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-slate-600 hover:text-slate-900 hover:border-teal-400 transition-all font-medium shadow-xs"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="relative flex items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask MediMind AI about your health results, lab markers, or lifestyle recommendations..."
          disabled={disabled}
          className="w-full pl-5 pr-14 py-4 rounded-3xl bg-white border border-slate-200 shadow-sm focus:outline-none focus:border-teal-500 text-sm text-slate-800 placeholder-slate-400 font-medium"
        />
        <button
          type="submit"
          disabled={!input.trim() || disabled}
          className="absolute right-2 p-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white transition-all shadow-md shadow-teal-600/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
