import React, { useState } from 'react';
import { Menu, Search, Mic, Bell, ArrowLeft, Play } from 'lucide-react';
import { useVideos } from '../../context/VideoContext';
import { NotificationDropdown } from '../modals/NotificationDropdown';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenUpload: () => void;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, onToggleSidebar }) => {
  const { searchQuery, setSearchQuery, notifications } = useVideos();
  const [showNotifications, setShowNotifications] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const unreadCount = notifications.filter((n: { read?: boolean }) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    if (localSearch.trim()) {
      setCurrentTab('search');
      setShowMobileSearch(false);
    }
  };

  if (currentTab === 'studio') {
    return (
      <header className="sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-[#0f0f0f] text-white border-b border-[#222]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentTab('home')}
            className="p-2 text-white hover:bg-[#272727] rounded-full transition-colors flex items-center gap-2 cursor-pointer"
            title="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-xs font-semibold">Creator Dashboard</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-white hover:bg-[#272727] rounded-full transition-colors cursor-pointer"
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
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-[var(--rh-surface)] text-[var(--rh-text)] border-b border-[var(--rh-border)] transition-colors duration-300">
      {/* Mobile Search Overlay */}
      {showMobileSearch ? (
        <div className="absolute inset-0 bg-[var(--rh-surface)] z-50 flex items-center px-4 gap-3 md:hidden">
          <button
            onClick={() => setShowMobileSearch(false)}
            className="p-2 text-[var(--rh-text)] hover:bg-[var(--rh-surface-2)] rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <form onSubmit={handleSearchSubmit} className="flex items-center flex-1">
            <div className="flex items-center w-full bg-[var(--rh-bg)] border border-[var(--rh-border)] rounded-l-full h-10 px-4 focus-within:border-[var(--rh-accent)]">
              <input
                type="text"
                autoFocus
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search RiderHub"
                className="w-full bg-transparent text-sm text-[var(--rh-text)] placeholder-[var(--rh-muted)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[var(--rh-surface-2)] border border-l-0 border-[var(--rh-border)] rounded-r-full h-10 px-5 flex items-center justify-center text-[var(--rh-text)] hover:opacity-90 transition-opacity"
            >
              <Search className="w-4 h-4 text-[var(--rh-muted)]" />
            </button>
          </form>
        </div>
      ) : null}

      {/* Left: Menu & RiderHub Logo */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-[var(--rh-text)] hover:bg-[var(--rh-surface-2)] rounded-full transition-colors cursor-pointer"
          title="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-3 font-bold tracking-tight group py-1 cursor-pointer"
        >
          <div
            className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-red-600 text-white shadow-md shadow-red-600/30 transition-transform group-hover:scale-105"
          >
            <Play className="w-4 h-4 fill-white text-white" />
          </div>
          <span className="text-base font-extrabold tracking-tight text-[var(--rh-text)]">
            Rider<span style={{ color: 'var(--rh-accent)' }}>Hub</span>
          </span>
        </button>
      </div>



      {/* Center: Desktop Search Bar & Microphone */}
      <div className="hidden md:flex items-center flex-1 max-w-xl mx-8 gap-3">
        <form onSubmit={handleSearchSubmit} className="flex items-center flex-1">
          <div className="flex items-center w-full bg-[var(--rh-bg)] border border-[var(--rh-border)] rounded-l-full h-10 px-4 focus-within:border-[var(--rh-accent)]">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent text-sm text-[var(--rh-text)] placeholder-[var(--rh-muted)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-[var(--rh-surface-2)] border border-l-0 border-[var(--rh-border)] rounded-r-full h-10 px-6 flex items-center justify-center text-[var(--rh-text)] hover:opacity-90 transition-opacity cursor-pointer"
            title="Search"
          >
            <Search className="w-4 h-4 text-[var(--rh-muted)]" />
          </button>
        </form>

        <button
          onClick={() => setCurrentTab('search')}
          className="p-2.5 bg-[var(--rh-surface-2)] hover:opacity-90 rounded-full text-[var(--rh-text)] transition-opacity shrink-0 cursor-pointer"
          title="Search"
        >
          <Mic className="w-4 h-4" />
        </button>
      </div>

      {/* Right: Mobile Search Icon, Notifications */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setShowMobileSearch(true)}
          className="md:hidden p-2 text-[var(--rh-text)] hover:bg-[var(--rh-surface-2)] rounded-full transition-colors cursor-pointer"
          title="Search"
        >
          <Search className="w-5 h-5" />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-[var(--rh-text)] hover:bg-[var(--rh-surface-2)] rounded-full transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span
                className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--rh-accent)', color: 'var(--rh-accent-text)' }}
              >
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifications && (
            <NotificationDropdown onClose={() => setShowNotifications(false)} />
          )}
        </div>
      </div>
    </header>
  );
};
