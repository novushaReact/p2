"use client";

import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

interface Message {
  role: string;
  content: string;
}

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto pt-8 pb-32 px-6 scroll-smooth" ref={scrollRef}>
      <div className="max-w-3xl mx-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="w-16 h-16 bg-indigo-500/10 rounded-3xl flex items-center justify-center border border-indigo-500/20 shadow-inner">
              <span className="text-3xl">👋</span>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">How can I help you today?</h2>
              <p className="text-slate-400 max-w-sm">
                Ask anything about your documents or start a new conversation.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-lg w-full pt-4">
              <QuickAction label="Summarize this PDF" />
              <QuickAction label="Key takeaways" />
              <QuickAction label="Explain concepts" />
              <QuickAction label="Extract data" />
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, index) => (
              <MessageBubble key={index} role={msg.role} content={msg.content} />
            ))}
            
            {isLoading && (
              <div className="flex flex-col items-start mb-8 animate-pulse">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-slate-700/50 rounded flex items-center justify-center">
                    <div className="w-3 h-3 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Assistant is thinking...</span>
                </div>
                <div className="w-2/3 h-12 bg-slate-800/40 rounded-2xl border border-white/5" />
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

const QuickAction = ({ label }: { label: string }) => (
  <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-300 hover:bg-white/10 hover:border-indigo-500/30 transition-all text-left">
    {label}
  </button>
);

export default ChatWindow;
