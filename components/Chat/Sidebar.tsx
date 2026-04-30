"use client";

import React from 'react';
import { Plus, Search, Folder, MessageSquare, User, Settings } from 'lucide-react';

interface Chat {
  id: string;
  title: string;
}

interface SidebarProps {
  recentChats: Chat[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ recentChats = [], activeChatId, onNewChat, onSelectChat }) => {
  return (
    <div className="w-[260px] h-screen bg-black/20 border-r border-white/10 flex flex-col transition-all duration-300">
      {/* App Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <MessageSquare size={18} className="text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white">P1 AI</span>
      </div>

      {/* Top Header */}
      <div className="p-4">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center gap-3 px-3 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all duration-200 group"
        >
          <div className="p-1 bg-indigo-500 rounded-lg group-hover:bg-indigo-600 transition-colors">
            <Plus size={16} className="text-white" />
          </div>
          <span className="text-sm font-medium text-slate-200">New Chat</span>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 space-y-1">
        <div className="space-y-1 py-2">
          <SidebarItem icon={<Search size={18} />} label="Search Chats" />
          <SidebarItem icon={<Folder size={18} />} label="Projects" />
        </div>

        <div className="pt-4 pb-2">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Recent</p>
          <div className="space-y-1">
            {recentChats.length > 0 ? (
              recentChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                    activeChatId === chat.id 
                      ? 'bg-white/10 text-white' 
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <MessageSquare size={16} className={activeChatId === chat.id ? 'text-indigo-400' : 'text-slate-500'} />
                  <span className="truncate">{chat.title}</span>
                </button>
              ))
            ) : (
              <p className="px-3 text-sm text-slate-600 italic">No recent chats</p>
            )}
          </div>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center justify-between group cursor-pointer p-2 rounded-xl hover:bg-white/5 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm">
              JD
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-slate-200">John Doe</span>
              <span className="text-xs text-slate-500">Free Plan</span>
            </div>
          </div>
          <Settings size={16} className="text-slate-500 hover:text-slate-300" />
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
    active ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
  }`}>
    <span className="text-slate-500">{icon}</span>
    {label}
  </button>
);

export default Sidebar;
