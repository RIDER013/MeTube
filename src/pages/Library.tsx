import React, { useState } from 'react';
import { useVideos } from '../context/VideoContext';
import { useAuth } from '../context/AuthContext';
import { Video, Channel } from '../types';
import { MOCK_CHANNELS } from '../data/mockData';
import { History, Clock, ThumbsUp, BookOpen, Users, Award, Zap, ChevronRight, X, ExternalLink, Sparkles, ArrowLeft, TrendingUp } from 'lucide-react';

interface LibraryProps {
  onSelectVideo: (video: Video) => void;
  setCurrentTab: (tab: string) => void;
}

export const Library: React.FC<LibraryProps> = ({ onSelectVideo, setCurrentTab }) => {
  const { videos, learningNotes } = useVideos();
  const { currentUser, logout } = useAuth();
  const [timePeriod, setTimePeriod] = useState<'today' | 'weekly' | 'monthly'>('today');
  const [showSubscriptionsModal, setShowSubscriptionsModal] = useState(false);

  const sections = [
    { title: 'Watch History', icon: History, tab: 'history', count: 14 },
    { title: 'Watch Later', icon: Clock, tab: 'watch-later', count: 5 },
    { title: 'Liked Videos', icon: ThumbsUp, tab: 'liked', count: videos.length },
    { title: 'Learning Notes', icon: BookOpen, tab: 'skill-mode', count: learningNotes.length },
  ];

  const lastWatchedVideo = videos[0] || null;
  const subscribedChannels = MOCK_CHANNELS.slice(0, 3);

  return (
    <div className="flex-1 p-4 lg:p-6 space-y-6 pt-3 lg:pt-5 bg-[var(--rh-bg)] text-[var(--rh-text)] transition-colors duration-300">
      {/* Back Arrow & Top Header Bar */}
      <div className="flex items-center gap-3 pb-1">
        <button
          type="button"
          onClick={() => setCurrentTab('home')}
          className="w-9 h-9 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-[var(--rh-accent)] rounded-xl flex items-center justify-center text-[var(--rh-text)] transition-all cursor-pointer shadow-sm"
          title="Back"
        >
          <ArrowLeft className="w-4 h-4 text-[var(--rh-accent)]" />
        </button>
      </div>

      {/* 1. User Profile & Sign Out at the Top */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--rh-border)]">
        <div className="flex items-center gap-3 min-w-0">
          {currentUser.avatar_url ? (
            <img
              src={currentUser.avatar_url}
              alt={currentUser.username}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover ring-2 ring-[var(--rh-accent)] shrink-0"
            />
          ) : (
            <div className="w-11 h-11 rounded-full bg-[var(--rh-accent-soft)] ring-2 ring-[var(--rh-accent)] flex items-center justify-center text-base font-bold text-[var(--rh-accent)] shrink-0">
              {currentUser.username?.[0]?.toUpperCase() || 'R'}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-base lg:text-lg font-extrabold text-[var(--rh-text)] truncate">{currentUser.username}</h1>
            <p className="text-xs text-[var(--rh-muted)] truncate">{currentUser.email}</p>
          </div>
        </div>
      </div>

      {/* 2. Recently Watched History Thumbnail Button */}
      {lastWatchedVideo && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--rh-text)] flex items-center gap-2">
              <History className="w-4 h-4 text-[var(--rh-accent)]" />
              <span>Recently Watched History</span>
            </h2>
            <button
              type="button"
              onClick={() => setCurrentTab('history')}
              className="text-xs font-semibold text-[var(--rh-accent)] hover:underline cursor-pointer"
            >
              See all
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelectVideo(lastWatchedVideo)}
            className="w-full p-3 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl flex items-center gap-3 text-left hover:border-[var(--rh-accent)] transition-all cursor-pointer group shadow-sm"
          >
            <div className="relative w-24 aspect-video rounded-xl overflow-hidden bg-black/40 shrink-0">
              <img
                src={lastWatchedVideo.thumbnail_url}
                alt={lastWatchedVideo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/80 text-white text-[9px] font-bold rounded">
                {lastWatchedVideo.duration_formatted}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xs sm:text-sm font-bold text-[var(--rh-text)] group-hover:text-[var(--rh-accent)] transition-colors line-clamp-1">
                {lastWatchedVideo.title}
              </h3>
              <p className="text-[11px] text-[var(--rh-muted)] mt-0.5 truncate">{lastWatchedVideo.channel?.name}</p>
              <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-[var(--rh-accent-soft)] text-[var(--rh-accent)] font-semibold">
                Resume playback
              </span>
            </div>
          </button>
        </div>
      )}



      {/* 4. Compact Section Buttons Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {sections.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentTab(sec.tab)}
              className="p-3 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl flex items-center gap-2.5 text-left hover:border-[var(--rh-accent)] transition-all cursor-pointer group"
            >
              <div className="w-7 h-7 rounded-lg bg-[var(--rh-accent-soft)] text-[var(--rh-accent)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-bold text-[var(--rh-text)] group-hover:text-[var(--rh-accent)] transition-colors truncate">
                  {sec.title}
                </h3>
                <p className="text-[10px] text-[var(--rh-muted)] tabular-nums">{sec.count} items</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Your future decorative section header */}
      <div className="flex items-center gap-3 my-3">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[var(--rh-border)] to-[var(--rh-accent)]" />
        <div className="px-3 py-1 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-full shadow-sm">
          <span className="text-xs font-extrabold tracking-wider uppercase text-[var(--rh-text)]">Your future</span>
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[var(--rh-border)] to-[var(--rh-accent)]" />
      </div>

      {/* 5. Vest Time & Skill Time Stats Sections with a Single Global Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[var(--rh-text)] flex items-center gap-2">
            <Zap className="w-4 h-4 text-[var(--rh-accent)]" />
            <span>Activity Monitoring Stats</span>
          </h3>
          <div className="flex items-center gap-1 bg-[var(--rh-surface)] p-1 rounded-xl border border-[var(--rh-border)]">
            <button
              type="button"
              onClick={() => setTimePeriod('today')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                timePeriod === 'today' ? 'bg-[var(--rh-accent)] text-[var(--rh-accent-text)]' : 'text-[var(--rh-muted)]'
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setTimePeriod('weekly')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                timePeriod === 'weekly' ? 'bg-[var(--rh-accent)] text-[var(--rh-accent-text)]' : 'text-[var(--rh-muted)]'
              }`}
            >
              Weekly
            </button>
            <button
              type="button"
              onClick={() => setTimePeriod('monthly')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                timePeriod === 'monthly' ? 'bg-[var(--rh-accent)] text-[var(--rh-accent-text)]' : 'text-[var(--rh-muted)]'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Vest Time Card */}
          <div className="p-4 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold text-[var(--rh-text)]">Vest Time Stats</h4>
            </div>
            <div className="flex items-center justify-between bg-[var(--rh-bg)] p-3 rounded-xl border border-[var(--rh-border)]">
              <span className="text-xs text-[var(--rh-muted)]">Active Investment Duration</span>
              <span className="text-base font-extrabold text-[var(--rh-text)] tabular-nums">
                {timePeriod === 'today' ? '2.5 hrs' : timePeriod === 'weekly' ? '18.4 hrs' : '74.2 hrs'}
              </span>
            </div>
          </div>

          {/* Skill Time Card */}
          <div className="p-4 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold text-[var(--rh-text)]">Skill Time Stats</h4>
            </div>
            <div className="flex items-center justify-between bg-[var(--rh-bg)] p-3 rounded-xl border border-[var(--rh-border)]">
              <span className="text-xs text-[var(--rh-muted)]">Active Learning & Mastery</span>
              <span className="text-base font-extrabold text-[var(--rh-text)] tabular-nums">
                {timePeriod === 'today' ? '1.8 hrs' : timePeriod === 'weekly' ? '12.8 hrs' : '52.1 hrs'}
              </span>
            </div>
          </div>
        </div>

        {/* Vest Time vs Skill Time Comparison (Today & Weekly) */}
        <div className="p-4 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl space-y-5">
          <div className="flex items-center justify-between border-b border-[var(--rh-border)] pb-2.5">
            <h4 className="text-xs font-extrabold tracking-wide uppercase text-[var(--rh-text)]">
              Vest Time vs Skill Time Comparison
            </h4>
          </div>

          {/* Today Comparison */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--rh-text)]">
              <span className="text-amber-400 font-extrabold text-sm">Vest Time: 2.5h</span>
              <span className="text-[var(--rh-muted)] uppercase tracking-wider text-[10px]">Today</span>
              <span className="text-cyan-400 font-extrabold text-sm">Skill Time: 1.8h</span>
            </div>
            <div className="relative w-full h-5 bg-[var(--rh-bg)] rounded-full overflow-hidden border border-[var(--rh-border)] shadow-inner flex items-center">
              <div className="w-full h-full bg-gradient-to-r from-cyan-400 via-indigo-500 via-rose-500 via-amber-400 to-cyan-400 animate-water-flow" />
            </div>
          </div>

          {/* Weekly Comparison */}
          <div className="space-y-2 pt-2 border-t border-[var(--rh-border)]/50">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--rh-text)]">
              <span className="text-amber-400 font-extrabold text-sm">Vest Time: 18.4h</span>
              <span className="text-[var(--rh-muted)] uppercase tracking-wider text-[10px]">Weekly</span>
              <span className="text-cyan-400 font-extrabold text-sm">Skill Time: 12.8h</span>
            </div>
            <div className="relative w-full h-5 bg-[var(--rh-bg)] rounded-full overflow-hidden border border-[var(--rh-border)] shadow-inner flex items-center">
              <div className="w-full h-full bg-gradient-to-r from-cyan-400 via-indigo-500 via-rose-500 via-amber-400 to-cyan-400 animate-water-flow" />
            </div>
          </div>
        </div>
      </div>

      {/* 6. Sign Out Option at the Very Bottom */}
      <div className="pt-4 border-t border-[var(--rh-border)] flex justify-center">
        <button
          type="button"
          onClick={() => void logout()}
          className="px-6 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-bold text-rose-400 rounded-2xl transition-colors cursor-pointer"
        >
          Sign out of RiderHub
        </button>
      </div>

      {/* Subscribed Channels Modal */}
      {showSubscriptionsModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-3xl p-5 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--rh-border)]">
              <h3 className="text-base font-extrabold text-[var(--rh-text)] flex items-center gap-2">
                <Users className="w-5 h-5 text-[var(--rh-accent)]" />
                <span>Subscribed Channels ({subscribedChannels.length})</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowSubscriptionsModal(false)}
                className="w-8 h-8 rounded-full bg-[var(--rh-surface-2)] text-[var(--rh-muted)] hover:text-[var(--rh-text)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {subscribedChannels.map((ch) => (
                <div
                  key={ch.id}
                  className="p-3 bg-[var(--rh-bg)] border border-[var(--rh-border)] rounded-2xl flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={ch.avatar_url}
                      alt={ch.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover shrink-0 ring-1 ring-[var(--rh-border)]"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[var(--rh-text)] truncate">{ch.name}</h4>
                      <p className="text-xs text-[var(--rh-muted)] truncate">{ch.handle} · {ch.subscribers_count.toLocaleString()} subs</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSubscriptionsModal(false);
                      setCurrentTab('home');
                    }}
                    className="px-3 py-1.5 bg-[var(--rh-surface-2)] text-[var(--rh-accent)] rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
