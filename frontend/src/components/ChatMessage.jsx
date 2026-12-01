import React from 'react';
import { Bot, User, AlertTriangle } from 'lucide-react';

export default function ChatMessage({ role, content, isFallback }) {
  const isAssistant = role === 'assistant';

  // Format markdown headers, bold, bullet points
  const formatContent = (text) => {
    if (!text) return null;
    const lines = text.split('\n');
    const headingColor = isAssistant ? 'text-slate-900' : 'text-white';
    const listColor = isAssistant ? 'text-slate-700' : 'text-white';
    const bodyColor = isAssistant ? 'text-slate-800' : 'text-white';

    return lines.map((line, idx) => {
      if (line.startsWith('### ')) {
        return <h3 key={idx} className={`font-bold text-base ${headingColor} mt-2 mb-1`}>{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={idx} className={`font-bold ${headingColor} my-1`}>{line.replace(/\*\*/g, '')}</p>;
      }
      if (line.startsWith('- ')) {
        return (
          <li key={idx} className={`ml-4 list-disc my-0.5 ${listColor}`}>
            {line.replace('- ', '')}
          </li>
        );
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-2" />;
      }
      return <p key={idx} className={`my-1 ${bodyColor} leading-relaxed`}>{line}</p>;
    });
  };

  return (
    <div className={`flex gap-3 my-4 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      {isAssistant && (
        <div className="w-9 h-9 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <Bot className="w-5 h-5" />
        </div>
      )}

      <div
        className={`max-w-2xl px-5 py-4 rounded-3xl text-sm shadow-sm ${
          isAssistant
            ? 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-sm'
            : 'bg-slate-900 text-white rounded-tr-sm'
        }`}
      >
        <div className="text-xs font-semibold text-slate-400 mb-1 flex items-center justify-between">
          <span>{isAssistant ? 'MediMind AI' : 'You'}</span>
          {isAssistant && isFallback && (
            <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200 font-medium">
              Development Mode
            </span>
          )}
        </div>

        <div className="prose prose-sm max-w-none">
          {formatContent(content)}
        </div>
      </div>

      {!isAssistant && (
        <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <User className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
