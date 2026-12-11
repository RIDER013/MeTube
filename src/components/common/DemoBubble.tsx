import React, { useState } from 'react';
import { Compass, Sparkles, X, ChevronRight, ChevronLeft, Home, Flame, Library, Settings, ShieldAlert, Film, History, Clock } from 'lucide-react';

interface DemoBubbleProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onReopenOnboarding: () => void;
}

const SCREENS = [
  { id: 'login-page', label: '1. Login Screen', icon: ShieldAlert },
  { id: 'onboarding-1', label: '2. Onboarding (Interests)', icon: Sparkles },
  { id: 'onboarding-2', label: '3. Onboarding (Dashboard)', icon: Sparkles },
  { id: 'home', label: '4. Home Feed', icon: Home },
  { id: 'explore', label: '5. Explore Hub', icon: Compass },
  { id: 'shorts', label: '6. Shorts Reels', icon: Flame },
  { id: 'library', label: '7. You / Library', icon: Library },
  { id: 'studio', label: '8. Creator Studio', icon: Film },
  { id: 'history', label: '9. History', icon: History },
  { id: 'watch-later', label: '10. Watch Later', icon: Clock },
  { id: 'settings', label: '11. Settings & Theme', icon: Settings },
  { id: 'admin', label: '12. Admin Console', icon: ShieldAlert },
];

export const DemoBubble: React.FC<DemoBubbleProps> = ({ currentTab, onSelectTab, onReopenOnboarding }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentIndex = SCREENS.findIndex((s) => s.id === currentTab);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;

  const handleNext = () => {
    const nextIdx = (safeIndex + 1) % SCREENS.length;
    onSelectTab(SCREENS[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (safeIndex - 1 + SCREENS.length) % SCREENS.length;
    onSelectTab(SCREENS[prevIdx].id);
  };

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex items-center select-none">
      {/* Expanded Menu Panel */}
      {isOpen && (
        <div className="mr-3 w-72 bg-[#121629] border border-cyan-500/30 rounded-2xl p-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl animate-in fade-in slide-in-from-right-3 duration-150">
          <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-extrabold text-white tracking-wider uppercase">Screen Controller</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Built-in Next / Back Quick Bar */}
          <div className="flex items-center justify-between gap-2 mb-2.5 bg-white/5 p-2 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={handlePrev}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span className="text-[11px] font-medium text-slate-300 truncate px-1">
              {safeIndex + 1} / {SCREENS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:brightness-110 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all shadow-sm"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Scrollable Screen List */}
          <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
            {SCREENS.map((s) => {
              const Icon = s.icon;
              const isActive = currentTab === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(s.id);
                    setIsOpen(false);
                  }}
                  className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-400/40 text-cyan-300 font-bold'
                      : 'hover:bg-white/5 text-slate-300 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span className="text-xs truncate">{s.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3 h-3 text-cyan-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="pt-2.5 mt-2.5 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onReopenOnboarding();
                setIsOpen(false);
              }}
              className="w-full py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:brightness-110 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/20 cursor-pointer transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reset & Restart Onboarding</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Interactive Bubble Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Demo page switcher bubble"
        className="group relative w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-[0_8px_25px_rgba(6,182,212,0.45)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border-2 border-white/30"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#070812]" />
        <Compass className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-90' : 'group-hover:rotate-45'}`} />
      </button>
    </div>
  );
};
