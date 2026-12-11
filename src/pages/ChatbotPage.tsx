import React, { useState } from 'react';
import { ArrowLeft, Bot, Send, Zap, Award, Activity } from 'lucide-react';

interface ChatbotPageProps {
  setCurrentTab: (tab: string) => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

export const ChatbotPage: React.FC<ChatbotPageProps> = ({ setCurrentTab }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'Hello! I am Ru, your colorful activity & time monitor AI. Today you have spent 2.5 hrs on Vest Time and 1.8 hrs on Skill Time (Total 4.3 hrs active session). How can I assist you with your progress today?',
      time: 'Just now',
    },
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: inputVal,
      time: 'Just now',
    };

    const query = inputVal.toLowerCase();
    let aiReply = 'I am tracking your active session continuously. You are maintaining an optimal 58% Vest and 42% Skill balance today!';

    if (query.includes('today') || query.includes('aaj') || query.includes('time') || query.includes('vel')) {
      aiReply = 'Today you have spent 2.5 hours on Vest Time (investment) and 1.8 hours on Skill Time (mastery). Your total active screen time today is 4.3 hours.';
    } else if (query.includes('vest')) {
      aiReply = 'Your Vest Time stats: Today: 2.5 hrs, Weekly: 18.4 hrs, Lifetime: 890 hrs. You are investing consistently in high-value content!';
    } else if (query.includes('skill') || query.includes('learning')) {
      aiReply = 'Your Skill Time stats: Today: 1.8 hrs (72% mastery goal), Weekly: 12.8 hrs, Lifetime: 640 hrs. Keep up the great learning momentum!';
    }

    const aiMsg: Message = {
      sender: 'ai',
      text: aiReply,
      time: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInputVal('');
  };

  const handleQuickPrompt = (promptText: string) => {
    setInputVal(promptText);
  };

  return (
    <div className="flex-1 p-4 lg:p-6 space-y-4 pt-3 lg:pt-5 bg-[var(--rh-bg)] text-[var(--rh-text)] transition-colors duration-300 flex flex-col h-[calc(100vh-3.5rem)]">
      {/* Top Bar with Back Arrow Only */}
      <div className="flex items-center pb-2 shrink-0">
        <button
          type="button"
          onClick={() => setCurrentTab('home')}
          className="w-9 h-9 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-[var(--rh-accent)] rounded-xl flex items-center justify-center text-[var(--rh-text)] transition-all cursor-pointer shadow-sm"
          title="Back"
        >
          <ArrowLeft className="w-4 h-4 text-[var(--rh-accent)]" />
        </button>
      </div>

      {/* Colorful Header Banner */}
      <div className="p-4 bg-gradient-to-r from-cyan-500/10 via-[var(--rh-surface)] to-rose-500/10 border border-cyan-500/30 rounded-2xl flex items-center justify-between shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-500/20 animate-pulse">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-[var(--rh-text)] flex items-center gap-2">
              <span className="bg-gradient-to-r from-cyan-400 via-rose-400 to-amber-300 bg-clip-text text-transparent text-base">Ru AI Monitor</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            </h1>
            <p className="text-[11px] text-[var(--rh-muted)]">Real-time colorful session time & productivity tracking</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-cyan-300 px-3 py-1.5 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
          <Activity className="w-3.5 h-3.5 animate-spin text-cyan-400" style={{ animationDuration: '4s' }} />
          <span>Active Tracking On</span>
        </div>
      </div>

      {/* Quick Stats Mini Cards */}
      <div className="grid grid-cols-2 gap-3 shrink-0">
        <div className="p-3 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-xl flex items-center gap-3 shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-[var(--rh-muted)] uppercase tracking-wide">Today Vest Time</p>
            <p className="text-sm font-extrabold text-[var(--rh-text)] tabular-nums">2.5 hrs</p>
          </div>
        </div>
        <div className="p-3 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-xl flex items-center gap-3 shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-cyan-400/20 text-cyan-400 flex items-center justify-center shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-[var(--rh-muted)] uppercase tracking-wide">Today Skill Time</p>
            <p className="text-sm font-extrabold text-[var(--rh-text)] tabular-nums">1.8 hrs</p>
          </div>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl p-4 overflow-y-auto space-y-3 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-[var(--rh-accent)] text-[var(--rh-accent-text)] shadow-sm'
                  : 'bg-gradient-to-tr from-cyan-400 via-indigo-500 to-rose-500 text-white shadow-md'
              }`}
            >
              {msg.sender === 'user' ? 'U' : <Bot className="w-4 h-4" />}
            </div>
            <div
              className={`max-w-[80%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-[var(--rh-accent)] text-[var(--rh-accent-text)] rounded-tr-xs'
                  : 'bg-[var(--rh-bg)] text-[var(--rh-text)] border border-[var(--rh-border)] rounded-tl-xs'
              }`}
            >
              <p>{msg.text}</p>
              <span className={`block text-[9px] mt-1 tabular-nums ${msg.sender === 'user' ? 'text-white/80 text-right' : 'text-[var(--rh-muted)]'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar shrink-0">
        <button
          type="button"
          onClick={() => handleQuickPrompt("How much time have I spent today?")}
          className="px-3 py-1.5 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-cyan-400 rounded-xl text-xs font-semibold text-[var(--rh-text)] whitespace-nowrap cursor-pointer transition-colors shadow-sm"
        >
          ⏱️ Today's Total Time
        </button>
        <button
          type="button"
          onClick={() => handleQuickPrompt("Show my Vest Time stats")}
          className="px-3 py-1.5 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-amber-400 rounded-xl text-xs font-semibold text-[var(--rh-text)] whitespace-nowrap cursor-pointer transition-colors shadow-sm"
        >
          ⚡ Vest Time Breakdown
        </button>
        <button
          type="button"
          onClick={() => handleQuickPrompt("Show my Skill Time mastery")}
          className="px-3 py-1.5 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-cyan-400 rounded-xl text-xs font-semibold text-[var(--rh-text)] whitespace-nowrap cursor-pointer transition-colors shadow-sm"
        >
          🎯 Skill Time Mastery
        </button>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="flex items-center gap-2 shrink-0">
        <div className="flex items-center flex-1 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl h-12 px-4 focus-within:border-cyan-400 shadow-sm">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ask Ru about your time and session stats..."
            className="w-full bg-transparent text-xs sm:text-sm text-[var(--rh-text)] placeholder-[var(--rh-muted)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-12 h-12 bg-gradient-to-r from-cyan-500 via-indigo-600 to-rose-500 text-white rounded-2xl flex items-center justify-center hover:opacity-90 transition-opacity shrink-0 cursor-pointer shadow-md"
          title="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
