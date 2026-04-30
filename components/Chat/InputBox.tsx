"use client";

import React, { useRef, useEffect } from 'react';
import { SendHorizontal, Paperclip, Square } from 'lucide-react';

interface InputBoxProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
  onStop?: () => void;
}

const InputBox: React.FC<InputBoxProps> = ({ value, onChange, onSend, isLoading, onStop }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0b1020] via-[#0b1020] to-transparent">
      <div className="max-w-3xl mx-auto relative">
        <div className="relative flex items-end w-full bg-slate-800/50 border border-white/10 rounded-2xl p-2 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/20 transition-all shadow-xl backdrop-blur-xl">
          <button className="p-3 text-slate-500 hover:text-slate-300 transition-colors">
            <Paperclip size={20} />
          </button>
          
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="How can I help you today?"
            className="flex-1 bg-transparent border-none focus:ring-0 text-slate-200 placeholder-slate-500 py-3 resize-none max-h-[200px]"
          />

          {isLoading ? (
            <button
              onClick={onStop}
              className="p-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all shadow-lg"
            >
              <Square size={18} fill="currentColor" />
            </button>
          ) : (
            <button
              onClick={onSend}
              disabled={!value.trim()}
              className={`p-3 rounded-xl transition-all ${
                value.trim()
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20'
                  : 'text-slate-600 bg-white/5'
              }`}
            >
              <SendHorizontal size={20} />
            </button>
          )}
        </div>
        <p className="text-[10px] text-center mt-3 text-slate-600">
          AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
};

export default InputBox;
