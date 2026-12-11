import React from 'react';
import { Home, Clapperboard, Bot, Bookmark, UserCircle, Library, History, Clock, ThumbsUp, Compass, Music, Gamepad2, Newspaper, Trophy, BarChart3, BookOpen } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isOpen: boolean;
  onClose?: () => void;
  onTriggerRu?: () => void;
  ruGlowing?: boolean;
  ruTimePopupVisible?: boolean;
  elapsedTimeStr?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, isOpen, onClose, onTriggerRu, ruGlowing, ruTimePopupVisible, elapsedTimeStr }) => {
  const [showBubbleMenu, setShowBubbleMenu] = React.useState(false);
  const mainItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shorts', label: 'Shorts', icon: Clapperboard },
    { id: 'chat', label: 'Ru', icon: Bot },
    { id: 'saved', label: 'Saved', icon: Bookmark },
    { id: 'library', label: 'You', icon: UserCircle },
  ];

  const libraryItems = [
    { id: 'library', label: 'Library', icon: Library },
    { id: 'history', label: 'History', icon: History },
    { id: 'watch-later', label: 'Watch Later', icon: Clock },
    { id: 'liked', label: 'Liked Videos', icon: ThumbsUp },
  ];

  const exploreItems = [
    { id: 'trending', label: 'Trending', icon: Compass },
    { id: 'music', label: 'Music', icon: Music },
    { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'sports', label: 'Sports', icon: Trophy },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/70 z-40 md:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Sidebar / Slide-over Drawer */}
      <aside
        className={`
        fixed md:sticky top-14 z-50 h-[calc(100vh-3.5rem)] bg-[var(--rh-surface)] text-[var(--rh-text)] flex flex-col shrink-0 transition-all duration-300 overflow-y-auto custom-scrollbar border-r border-[var(--rh-border)]
        ${
          isOpen
            ? 'translate-x-0 w-64 md:w-60 px-3 py-3'
            : '-translate-x-full md:translate-x-0 md:w-18 items-center py-3'
        }
      `}
      >
        {isOpen ? (
          <>
            {/* Simple Mode & Creator Mode Switcher at top above Home */}
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[var(--rh-border)]">
              <button
                onClick={() => {
                  setCurrentTab('home');
                  if (onClose) onClose();
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                style={
                  currentTab !== 'studio'
                    ? { backgroundColor: 'var(--rh-accent)', color: 'var(--rh-accent-text)' }
                    : { backgroundColor: 'var(--rh-surface-2)', color: 'var(--rh-text)' }
                }
              >
                <span>Simple</span>
              </button>
              <button
                onClick={() => {
                  setCurrentTab('studio');
                  if (onClose) onClose();
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                style={
                  currentTab === 'studio'
                    ? { backgroundColor: 'var(--rh-accent)', color: 'var(--rh-accent-text)' }
                    : { backgroundColor: 'var(--rh-surface-2)', color: 'var(--rh-text)' }
                }
              >
                <BarChart3 className="w-3.5 h-3.5" style={{ color: currentTab === 'studio' ? 'var(--rh-accent-text)' : 'var(--rh-accent)' }} />
                <span>Creator</span>
              </button>
            </div>

            {/* Glowing Bubble right below top ribbon */}
<div style={{display: 'none'}} className="relative py-3 px-2 border-b border-[var(--rh-border)]">
              <div
                onClick={() => setShowBubbleMenu(!showBubbleMenu)}
                className="w-full flex items-center justify-between p-2.5 rounded-2xl bg-gradient-to-r from-red-600/25 via-pink-600/25 to-purple-600/25 border border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.5)] cursor-pointer animate-pulse hover:shadow-[0_0_30px_rgba(239,68,68,0.8)] transition-all"
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
                  <span className="text-xs font-extrabold text-white tracking-wider">Timepass & Skills</span>
                </div>
                <span className="text-[10px] text-red-200 font-bold bg-red-950/80 px-2 py-0.5 rounded-full border border-red-500/40">Switch</span>
              </div>

              {showBubbleMenu && (
                <div className="absolute left-2 right-2 top-full mt-1 bg-[#1a1418] border border-red-500/50 rounded-2xl shadow-2xl p-2 z-50 space-y-1">
                  <button
                    onClick={() => {
                      setCurrentTab('home');
                      setShowBubbleMenu(false);
                      if (onClose) onClose();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-white hover:bg-red-600/20 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Timepass</span>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentTab('skill-mode');
                      setShowBubbleMenu(false);
                      if (onClose) onClose();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-white hover:bg-red-600/20 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>Skills</span>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-1 py-4 border-b border-[var(--rh-border)]">
              {mainItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                const isRu = item.id === 'chat';
                return (
                  <div key={item.id} className="relative">
                    <button
                      onClick={() => {
                        if (isRu) {
                          if (onTriggerRu) onTriggerRu();
                        } else {
                          setCurrentTab(item.id);
                        }
                        if (onClose) onClose();
                      }}
                      className={`w-full flex items-center gap-6 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[var(--rh-surface-2)] text-[var(--rh-text)] font-semibold'
                          : 'text-[var(--rh-muted)] hover:bg-[var(--rh-surface-2)] hover:text-[var(--rh-text)]'
                      } ${isRu && ruGlowing ? 'ring-2 ring-amber-600 bg-amber-950/25 shadow-[0_0_25px_rgba(217,119,6,0.85)] scale-[1.02]' : ''}`}
                    >
                      <Icon className="w-5 h-5" style={isActive || isRu ? { color: isRu ? '#d97706' : 'var(--rh-accent)' } : undefined} />
                      <span>{item.label}</span>
                    </button>
                    {isRu && ruTimePopupVisible && (
                      <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 z-50 bg-[#291408] text-amber-200 text-xs font-bold px-3 py-1.5 rounded-xl shadow-2xl border border-amber-600/50 whitespace-nowrap animate-bounce">
                        Active: {elapsedTimeStr || '0s'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-1 py-4 border-b border-[var(--rh-border)]">
              <p className="px-3 mb-2 text-xs font-bold text-[var(--rh-text)] uppercase tracking-wider">You</p>
              {libraryItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      if (onClose) onClose();
                    }}
                    className={`w-full flex items-center gap-6 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--rh-surface-2)] text-[var(--rh-text)] font-semibold'
                        : 'text-[var(--rh-muted)] hover:bg-[var(--rh-surface-2)] hover:text-[var(--rh-text)]'
                    }`}
                  >
                    <Icon className="w-5 h-5" style={isActive ? { color: 'var(--rh-accent)' } : undefined} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1 py-4">
              <p className="px-3 mb-2 text-xs font-bold text-[var(--rh-text)] uppercase tracking-wider">Explore</p>
              {exploreItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      if (onClose) onClose();
                    }}
                    className={`w-full flex items-center gap-6 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--rh-surface-2)] text-[var(--rh-text)] font-semibold'
                        : 'text-[var(--rh-muted)] hover:bg-[var(--rh-surface-2)] hover:text-[var(--rh-text)]'
                    }`}
                  >
                    <Icon className="w-5 h-5" style={isActive ? { color: 'var(--rh-accent)' } : undefined} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="hidden md:flex flex-col items-center space-y-6">
            <button
              onClick={() => setCurrentTab('studio')}
              className={`flex flex-col items-center justify-center w-16 h-18 rounded-xl transition-colors cursor-pointer ${
                currentTab === 'studio'
                  ? 'text-[var(--rh-text)] bg-[var(--rh-surface-2)]'
                  : 'text-[var(--rh-muted)] hover:bg-[var(--rh-surface-2)] hover:text-[var(--rh-text)]'
              }`}
              title="Creator Mode"
            >
              <BarChart3 className="w-5 h-5 mb-1" style={{ color: 'var(--rh-accent)' }} />
              <span className="text-[9px] tracking-tight">Studio</span>
            </button>
            {mainItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              const isRu = item.id === 'chat';
              return (
                <div key={item.id} className="relative">
                  <button
                    onClick={() => {
                      if (isRu) {
                        if (onTriggerRu) onTriggerRu();
                      } else {
                        setCurrentTab(item.id);
                      }
                    }}
                    className={`flex flex-col items-center justify-center w-16 h-18 rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? 'text-[var(--rh-text)] bg-[var(--rh-surface-2)]'
                        : 'text-[var(--rh-muted)] hover:bg-[var(--rh-surface-2)] hover:text-[var(--rh-text)]'
                    } ${isRu && ruGlowing ? 'ring-2 ring-amber-600 bg-amber-950/25 shadow-[0_0_25px_rgba(217,119,6,0.85)] scale-[1.03]' : ''}`}
                  >
                    <Icon className="w-5 h-5 mb-1" style={isActive || isRu ? { color: isRu ? '#d97706' : 'var(--rh-accent)' } : undefined} />
                    <span className="text-[10px] tracking-tight">{item.label}</span>
                  </button>
                  {isRu && ruTimePopupVisible && (
                    <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 z-50 bg-[#291408] text-amber-200 text-xs font-bold px-3 py-1.5 rounded-xl shadow-2xl border border-amber-600/50 whitespace-nowrap animate-bounce">
                      Active: {elapsedTimeStr || '0s'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </aside>
    </>
  );
};
