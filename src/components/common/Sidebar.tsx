import React from 'react';
import { Home, Flame, Video, Compass, Library, History, Clock, ThumbsUp, Users, Shield, Settings, BookOpen } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, isOpen }) => {
  const menuSections = [
    {
      title: 'Feed',
      items: [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'shorts', label: 'Shorts', icon: Flame },
        { id: 'explore', label: 'Explore', icon: Compass },
      ]
    },
    {
      title: 'Unique Features',
      items: [
        { id: 'watch-together', label: 'Watch Together', icon: Users },
        { id: 'skill-mode', label: 'Skill Mode (Notes)', icon: BookOpen },
        { id: 'studio', label: 'Creator Studio', icon: Video },
      ]
    },
    {
      title: 'You',
      items: [
        { id: 'channel', label: 'Your Channel', icon: Video },
        { id: 'library', label: 'Library', icon: Library },
        { id: 'history', label: 'History', icon: History },
        { id: 'watch-later', label: 'Watch Later', icon: Clock },
        { id: 'liked', label: 'Liked Videos', icon: ThumbsUp },
      ]
    },
    {
      title: 'Management',
      items: [
        { id: 'admin', label: 'Admin Dashboard', icon: Shield },
        { id: 'settings', label: 'Settings', icon: Settings },
      ]
    }
  ];

  if (!isOpen) return null;

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col shrink-0 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto px-3 py-4 custom-scrollbar">
      {menuSections.map((section, idx) => (
        <div key={idx} className="mb-6 last:mb-0">
          <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {section.title}
          </p>
          <div className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-red-600/15 text-red-500 font-semibold'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-red-500' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
};
