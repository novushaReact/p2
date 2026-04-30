"use client";

import { useState } from "react";
import { useChat } from "../hooks/useChat";
import Sidebar from "../components/Chat/Sidebar";
import ChatWindow from "../components/Chat/ChatWindow";
import InputBox from "../components/Chat/InputBox";
import { RefreshCcw, AlertCircle } from "lucide-react";

export default function Home() {
  const {
    messages,
    responseText,
    error,
    isLoading,
    sendMessage,
    clearMessages,
    stopGeneration,
  } = useChat();

  const [activeChatId, setActiveChatId] = useState<string | null>("1");
  const [recentChats] = useState([
    { id: '1', title: 'AI Assistant' },
  ]);

  const [inputValue, setInputValue] = useState("");

  const displayMessages = [...messages];
  if (isLoading && responseText) {
    const lastMessage = displayMessages[displayMessages.length - 1];
    if (!lastMessage || lastMessage.role !== "assistant") {
      displayMessages.push({ role: "assistant", content: responseText });
    } else {
      displayMessages[displayMessages.length - 1] = {
        ...lastMessage,
        content: responseText,
      };
    }
  }

  const onSend = () => {
    if (!inputValue.trim() || isLoading) return;
    void sendMessage(inputValue);
    setInputValue("");
  };

  const handleRetry = () => {
    if (messages.length > 0) {
      const lastUserMessage = [...messages].reverse().find(m => m.role === "user");
      if (lastUserMessage) {
        void sendMessage(lastUserMessage.content, true);
      }
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#0b1020] text-slate-200 overflow-hidden font-sans">
      {/* Sidebar */}
      <Sidebar 
        recentChats={recentChats} 
        activeChatId={activeChatId}
        onNewChat={clearMessages}
        onSelectChat={(id) => setActiveChatId(id)}
      />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-black/10 backdrop-blur-md z-10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
            <h1 className="text-sm font-semibold tracking-tight text-slate-100">
              {recentChats.find(c => c.id === activeChatId)?.title || 'New Chat'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={clearMessages}
              className="text-xs font-medium text-slate-400 hover:text-rose-400 transition-colors"
            >
              Clear History
            </button>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2 px-2 py-1 bg-white/5 rounded-md border border-white/10">
              <span className="text-[10px] font-bold text-indigo-400">Ollama</span>
            </div>
          </div>
        </header>

        {/* Conversation */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          <ChatWindow messages={displayMessages} isLoading={isLoading && !responseText} />
          
          {error && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-xl px-4 animate-slide-up">
              <div className="bg-rose-500/10 border border-rose-500/20 backdrop-blur-xl p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-rose-200">
                  <AlertCircle size={20} />
                  <p className="text-sm font-medium">{error}</p>
                </div>
                <button 
                  onClick={handleRetry}
                  className="flex items-center gap-2 px-3 py-1.5 bg-rose-500 text-white rounded-lg text-xs font-bold hover:bg-rose-600 transition-colors"
                >
                  <RefreshCcw size={14} />
                  Retry
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <InputBox 
          value={inputValue} 
          onChange={setInputValue} 
          onSend={onSend} 
          isLoading={isLoading} 
          onStop={stopGeneration}
        />
      </main>
    </div>
  );
}


