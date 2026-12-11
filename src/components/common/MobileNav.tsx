import React from 'react';
import { Home, Clapperboard, Bot, Bookmark, UserCircle } from 'lucide-react';

interface MobileNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onTriggerRu?: () => void;
  ruGlowing?: boolean;
  ruTimePopupVisible?: boolean;
  elapsedTimeStr?: string;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentTab, setCurrentTab, onTriggerRu, ruGlowing, ruTimePopupVisible, elapsedTimeStr }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home, action: () => setCurrentTab('home') },
    { id: 'shorts', label: 'Shorts', icon: Clapperboard, action: () => setCurrentTab('shorts') },
    { id: 'chat', label: 'Ru', icon: Bot, action: () => { if (onTriggerRu) onTriggerRu(); } },
    { id: 'saved', label: 'Saved', icon: Bookmark, action: () => setCurrentTab('saved') },
    { id: 'library', label: 'You', icon: UserCircle, action: () => setCurrentTab('library') },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--rh-surface)] border-t border-[var(--rh-border)] grid grid-cols-5 h-14 items-center px-1 transition-colors duration-300">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentTab === tab.id;
        const isRu = tab.id === 'chat';
        return (
          <div key={tab.id} className="relative h-full flex items-center justify-center">
            <button
              onClick={tab.action}
              className={`flex flex-col items-center justify-center w-full h-full transition-all cursor-pointer ${
                isRu && ruGlowing ? 'bg-amber-950/30 ring-2 ring-amber-600 shadow-[0_0_20px_rgba(217,119,6,0.85)] scale-105 rounded-xl' : ''
              }`}
              style={{ color: isActive || isRu ? (isRu ? '#d97706' : 'var(--rh-accent)') : 'var(--rh-muted)' }}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className={`text-[10px] tracking-tight ${isActive ? 'font-bold' : ''}`}>
                {tab.label}
              </span>
            </button>
            {isRu && ruTimePopupVisible && (
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-50 bg-[#291408] text-amber-200 text-[11px] font-bold px-3 py-1 rounded-xl shadow-2xl border border-amber-600/50 whitespace-nowrap animate-bounce">
                Active: {elapsedTimeStr || '0s'}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
};
