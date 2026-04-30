"use client";

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check, User, Bot } from 'lucide-react';

interface MessageBubbleProps {
  role: string;
  content: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ role, content }) => {
  const isUser = role === 'user';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex flex-col mb-8 animate-slide-up ${isUser ? 'items-end' : 'items-start'}`}>
      <div className={`flex items-center gap-2 mb-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className={`p-1 rounded-md ${isUser ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-700/50 text-slate-400'}`}>
          {isUser ? <User size={14} /> : <Bot size={14} />}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
          {isUser ? 'User' : 'Assistant'}
        </span>
      </div>

      <div className="relative group max-w-[85%]">
        <div className={`px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
          isUser 
            ? 'bg-indigo-600 text-white rounded-tr-none' 
            : 'bg-slate-800/80 text-slate-200 border border-white/5 rounded-tl-none'
        }`}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{content}</p>
          ) : (
            <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-black/30 prose-pre:border prose-pre:border-white/10">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && (
          <button 
            onClick={handleCopy}
            className="absolute -right-10 top-2 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-white/5 text-slate-500 hover:text-slate-300"
            title="Copy to clipboard"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
