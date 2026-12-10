import React, { useState } from 'react';
import { Menu, Search, Mic, Video, Bell, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useVideos } from '../../context/VideoContext';
import { NotificationDropdown } from '../modals/NotificationDropdown';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenUpload: () => void;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, onOpenUpload, onToggleSidebar }) => {
  const { currentUser } = useAuth();
  const { searchQuery, setSearchQuery, notifications } = useVideos();
  const [showNotifications, setShowNotifications] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const unreadCount = notifications.filter((n: any) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    if (localSearch.trim()) {
      setCurrentTab('search');
    }
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-[#0f0f0f] border-b border-[#222]">
      {/* Left: Menu & YouTube Logo with Premium Badge */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-white hover:bg-[#272727] rounded-full transition-colors"
          title="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-1.5 text-white font-bold text-lg tracking-tighter relative group"
        >
          <div className="flex items-center justify-center w-7 h-5 bg-red-600 rounded-md shadow-sm">
            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[7px] border-l-white border-b-[4px] border-b-transparent ml-0.5" />
          </div>
          <span className="font-semibold text-white tracking-normal text-base ml-0.5">YouTube</span>
          <span className="absolute -top-1 -right-7 bg-red-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase tracking-widest shadow-sm">
            RU
          </span>
        </button>
      </div>

      {/* Center: Search Bar & Microphone */}
      <div className="hidden md:flex items-center flex-1 max-w-xl mx-8 gap-3">
        <form onSubmit={handleSearchSubmit} className="flex items-center flex-1">
          <div className="flex items-center w-full bg-[#121212] border border-[#303030] rounded-l-full h-10 px-4 focus-within:border-blue-500">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent text-sm text-white placeholder-[#aaa] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-[#222] border border-l-0 border-[#303030] rounded-r-full h-10 px-6 flex items-center justify-center text-white hover:bg-[#272727] transition-colors"
          >
            <Search className="w-4 h-4 text-[#aaa]" />
          </button>
        </form>

        <button
          onClick={() => alert('Voice search activated')}
          className="p-2.5 bg-[#222] hover:bg-[#272727] rounded-full text-white transition-colors shrink-0"
          title="Search with your voice"
        >
          <Mic className="w-4 h-4" />
        </button>
      </div>

      {/* Right: Create, Notifications, Avatar */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenUpload}
          className="flex items-center gap-2 px-3 py-1.5 bg-[#222] hover:bg-[#272727] text-white text-xs font-semibold rounded-full transition-colors"
        >
          <Video className="w-4 h-4" />
          <span className="hidden sm:inline">Create</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-white hover:bg-[#272727] rounded-full transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifications && (
            <NotificationDropdown onClose={() => setShowNotifications(false)} />
          )}
        </div>

        <button className="flex items-center p-0.5 rounded-full hover:ring-2 hover:ring-blue-500 transition-all">
          <img
            src={currentUser.avatar_url}
            alt={currentUser.username}
            className="w-8 h-8 rounded-full object-cover"
          />
        </button>
      </div>
    </header>
  );
};
