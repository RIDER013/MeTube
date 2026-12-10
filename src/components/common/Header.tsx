import React, { useState } from 'react';
import { Play, Search, Video, Bell, User as UserIcon, Menu, X, Shield, PlusCircle } from 'lucide-react';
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
  const { currentUser, currentChannel } = useAuth();
  const { searchQuery, setSearchQuery, notifications } = useVideos();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    if (localSearch.trim()) {
      setCurrentTab('search');
    }
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-4 px-4 lg:px-6 h-16 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      {/* Zone 1: Brand & Sidebar Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-2 text-white font-bold tracking-tight text-xl group"
        >
          <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:bg-red-500 transition-colors">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
          <span className="font-extrabold tracking-tighter text-2xl bg-gradient-to-r from-white via-slate-100 to-red-400 bg-clip-text text-transparent">
            MeTube
          </span>
        </button>
      </div>

      {/* Zone 2: Search Bar */}
      <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-xl mx-4">
        <div className="relative w-full flex items-center">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search videos, creators, or tags..."
            className="w-full h-10 pl-4 pr-12 bg-slate-900 border border-slate-800 rounded-full text-sm text-white placeholder-slate-400 focus:outline-none focus:border-red-500 transition-colors"
          />
          <button
            type="submit"
            className="absolute right-1 px-4 h-8 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full flex items-center justify-center transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Zone 3: Actions & Profile */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenUpload}
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 bg-red-600 hover:bg-red-500 text-white rounded-full text-xs font-semibold shadow-lg shadow-red-600/20 transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Upload</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 text-slate-300 hover:text-white rounded-full hover:bg-slate-900 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifications && (
            <NotificationDropdown onClose={() => setShowNotifications(false)} />
          )}
        </div>

        {/* User Avatar Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-red-500 transition-all"
          >
            <img
              src={currentUser.avatar_url}
              alt={currentUser.username}
              className="w-9 h-9 rounded-full object-cover border border-slate-700"
            />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-2 z-50">
              <div className="px-4 py-3 border-b border-slate-800">
                <p className="text-sm font-bold text-white">{currentUser.username}</p>
                <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                {currentChannel && (
                  <p className="text-xs text-red-400 mt-1 font-medium">Channel: {currentChannel.name}</p>
                )}
              </div>
              <div className="py-1">
                <button
                  onClick={() => { setCurrentTab('channel'); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2.5"
                >
                  <Video className="w-4 h-4 text-slate-400" />
                  <span>My Channel</span>
                </button>
                <button
                  onClick={() => { setCurrentTab('studio'); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2.5"
                >
                  <Shield className="w-4 h-4 text-slate-400" />
                  <span>Creator Studio</span>
                </button>
                <button
                  onClick={() => { setCurrentTab('admin'); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2.5"
                >
                  <Shield className="w-4 h-4 text-red-400" />
                  <span>Admin Dashboard</span>
                </button>
              </div>
              <div className="border-t border-slate-800 pt-1">
                <button
                  onClick={() => { setCurrentTab('settings'); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800"
                >
                  Settings & Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
