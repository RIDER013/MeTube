import React from 'react';
import { Home, Flame, Clapperboard, Library, History, Clock, ThumbsUp, Settings } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, isOpen }) => {
  const mainItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shorts', label: 'Shorts', icon: Flame },
    { id: 'explore', label: 'Subscriptions', icon: Clapperboard },
  ];

  const libraryItems = [
    { id: 'library', label: 'Library', icon: Library },
    { id: 'history', label: 'History', icon: History },
    { id: 'watch-later', label: 'Watch Later', icon: Clock },
    { id: 'liked', label: 'Liked Videos', icon: ThumbsUp },
  ];

  if (!isOpen) {
    return (
      <aside className="w-18 bg-[#0f0f0f] flex flex-col items-center py-3 shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 space-y-6">
        {mainItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-18 rounded-xl transition-colors ${
                isActive ? 'text-white bg-[#272727]' : 'text-[#aaa] hover:bg-[#272727] hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </aside>
    );
  }

  return (
    <aside className="w-60 bg-[#0f0f0f] flex flex-col shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 overflow-y-auto px-3 py-3 custom-scrollbar">
      <div className="space-y-1 pb-4 border-b border-[#272727]">
        {mainItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-6 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-[#272727] text-white font-semibold' : 'text-[#aaa] hover:bg-[#272727] hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-1 py-4 border-b border-[#272727]">
        <p className="px-3 mb-2 text-xs font-bold text-white uppercase tracking-wider">You</p>
        {libraryItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-6 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-[#272727] text-white font-semibold' : 'text-[#aaa] hover:bg-[#272727] hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
