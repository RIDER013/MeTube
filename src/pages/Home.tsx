import React, { useMemo } from 'react';
import { useVideos } from '../context/VideoContext';
import { useAuth } from '../context/AuthContext';
import { Video } from '../types';
import { CheckCircle2, Play } from 'lucide-react';
import {
  INTEREST_CATEGORIES,
  getDashboardThemeById,
} from '../data/onboardingThemes';

interface HomeProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
  setCurrentTab?: (tab: string) => void;
  ruGlow?: boolean;
}

export const Home: React.FC<HomeProps> = ({ onSelectVideo, onSelectChannel, setCurrentTab, ruGlow }) => {
  const [showBoyMenu, setShowBoyMenu] = React.useState(false);
  const { videos, activeCategory, setActiveCategory } = useVideos();
  const { interests, dashboardThemeId } = useAuth();

  const activeTheme = useMemo(() => getDashboardThemeById(dashboardThemeId), [dashboardThemeId]);

  // Prioritize the user's chosen interests right at the start of the category bar
  const categories = useMemo(() => {
    const selectedLabels = INTEREST_CATEGORIES.filter((c) => interests.includes(c.id)).map(
      (c) => c.label
    );
    const defaultExtras = ['Gaming', 'Technology', 'Music', 'Cooking', 'Automotive', 'Coding'];
    const merged = ['All', ...selectedLabels];
    defaultExtras.forEach((cat) => {
      if (!merged.some((item) => item.toLowerCase() === cat.toLowerCase())) {
        merged.push(cat);
      }
    });
    return merged;
  }, [interests]);

  // Map user-selected interest IDs to matching video category keywords
  const preferredVideoCategories = useMemo(() => {
    const set = new Set<string>();
    INTEREST_CATEGORIES.filter((c) => interests.includes(c.id)).forEach((c) => {
      c.videoCategories.forEach((vc) => set.add(vc.toLowerCase()));
      set.add(c.label.toLowerCase());
    });
    return set;
  }, [interests]);

  const displayedVideos = useMemo(() => {
    const standardVideos = videos.filter((v: Video) => !v.is_short);

    // Sort videos matching user's selected interests to the top
    const prioritized = [...standardVideos].sort((a, b) => {
      const aMatch = preferredVideoCategories.has(a.category.toLowerCase()) ? 1 : 0;
      const bMatch = preferredVideoCategories.has(b.category.toLowerCase()) ? 1 : 0;
      return bMatch - aMatch;
    });

    if (activeCategory === 'All') {
      return prioritized;
    }

    const interestEntry = INTEREST_CATEGORIES.find(
      (c) => c.label.toLowerCase() === activeCategory.toLowerCase()
    );
    const matchTargets = new Set<string>([activeCategory.toLowerCase()]);
    if (interestEntry) {
      interestEntry.videoCategories.forEach((vc) => matchTargets.add(vc.toLowerCase()));
    }

    const exact = prioritized.filter(
      (v) =>
        matchTargets.has('all') ||
        matchTargets.has(v.category.toLowerCase()) ||
        v.tags.some((t) => matchTargets.has(t.toLowerCase()))
    );

    // Keep feed full & useful even for niche categories without dedicated mock uploads yet
    return exact.length > 0 ? exact : prioritized;
  }, [videos, activeCategory, preferredVideoCategories]);

  const renderVideoCard = (video: Video, compact = false) => (
    <div
      key={video.id}
      onClick={() => onSelectVideo(video)}
      className={`group flex flex-col cursor-pointer transition-all duration-200 ${
        compact
          ? 'rounded-2xl p-2.5 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-[var(--rh-accent)] space-y-2.5'
          : 'space-y-3'
      }`}
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-[var(--rh-surface-2)]">
        <img
          src={video.thumbnail_url}
          alt={video.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-black/80 text-white text-[11px] font-semibold rounded">
          {video.duration_formatted}
        </span>
      </div>

      <div className="flex gap-3 relative">
        <img
          src={video.channel?.avatar_url || ''}
          alt={video.channel?.name || 'Channel'}
          referrerPolicy="no-referrer"
          className="w-9 h-9 rounded-full object-cover shrink-0 bg-[var(--rh-surface-2)]"
          onClick={(e) => {
            e.stopPropagation();
            if (video.channel_id) onSelectChannel(video.channel_id);
          }}
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-[var(--rh-text)] line-clamp-2 leading-snug group-hover:opacity-85">
            {video.title}
          </h3>
          <p
            className="text-xs text-[var(--rh-muted)] hover:text-[var(--rh-text)] mt-1 flex items-center gap-1"
            onClick={(e) => {
              e.stopPropagation();
              if (video.channel_id) onSelectChannel(video.channel_id);
            }}
          >
            <span className="truncate">{video.channel?.name || 'Creator'}</span>
            {video.channel?.verified && <CheckCircle2 className="w-3 h-3 shrink-0" />}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-[var(--rh-muted)] mt-0.5 font-mono tabular-nums">
            <span>{(video.views_count / 1000).toFixed(1)}K views</span>
            <span aria-hidden="true">·</span>
            <span>{video.category}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const featuredVideo = displayedVideos[0];
  const restVideos = displayedVideos.slice(1);

  return (
    <div className="flex-1 p-4 lg:p-6 space-y-6 bg-[var(--rh-bg)] relative overflow-hidden transition-colors duration-300">

      {/* Subtle Theme Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-8 w-80 h-80 rounded-full blur-[110px]"
        style={{ backgroundColor: 'var(--rh-hero-glow)' }}
      />

      {/* Personalized Category Filter Bar */}
      <div className="relative z-10 flex items-center gap-2.5 overflow-x-auto pb-1 custom-scrollbar">
        {categories.map((cat: string) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border"
              style={
                isActive
                  ? {
                      backgroundColor: 'var(--rh-accent)',
                      color: 'var(--rh-accent-text)',
                      borderColor: 'var(--rh-accent)',
                    }
                  : {
                      backgroundColor: 'var(--rh-surface-2)',
                      color: 'var(--rh-text)',
                      borderColor: 'var(--rh-border)',
                    }
              }
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Layout 1: Spotlight Hero + 3-Col Grid */}
      {activeTheme.layoutStyle === 'spotlight' && featuredVideo && (
        <div className="relative z-10 space-y-6">
          <div
            onClick={() => onSelectVideo(featuredVideo)}
            className="group relative rounded-3xl overflow-hidden border border-[var(--rh-border)] bg-[var(--rh-surface)] grid grid-cols-1 lg:grid-cols-12 cursor-pointer shadow-lg"
          >
            <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[280px] overflow-hidden bg-[var(--rh-surface-2)]">
              <img
                src={featuredVideo.thumbnail_url}
                alt={featuredVideo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/80 text-white text-xs font-semibold rounded">
                {featuredVideo.duration_formatted}
              </span>
            </div>
            <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--rh-accent)' }}
                >
                  {featuredVideo.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--rh-text)] leading-tight text-balance">
                  {featuredVideo.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--rh-muted)] line-clamp-2">
                  {featuredVideo.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--rh-border)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={featuredVideo.channel?.avatar_url || ''}
                    alt={featuredVideo.channel?.name || 'Creator'}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover shrink-0"
                  />
                  <span className="text-xs font-semibold text-[var(--rh-text)] truncate">
                    {featuredVideo.channel?.name || 'Creator'}
                  </span>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold shrink-0"
                  style={{ backgroundColor: 'var(--rh-accent)', color: 'var(--rh-accent-text)' }}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch</span>
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {restVideos.map((video) => renderVideoCard(video))}
          </div>
        </div>
      )}

      {/* Layout 2: Magazine Asymmetric Feature + Stacked Sidebar Cards */}
      {activeTheme.layoutStyle === 'magazine' && featuredVideo && (
        <div className="relative z-10 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            <div
              onClick={() => onSelectVideo(featuredVideo)}
              className="lg:col-span-2 group relative rounded-3xl overflow-hidden border border-[var(--rh-border)] bg-[var(--rh-surface)] cursor-pointer flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={featuredVideo.thumbnail_url}
                  alt={featuredVideo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                    {featuredVideo.category} · {featuredVideo.duration_formatted}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-extrabold leading-snug line-clamp-2">
                    {featuredVideo.title}
                  </h2>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3.5 justify-between">
              {restVideos.slice(0, 3).map((video) => (
                <div
                  key={video.id}
                  onClick={() => onSelectVideo(video)}
                  className="flex gap-3 p-2.5 rounded-2xl bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-[var(--rh-accent)] transition-colors cursor-pointer"
                >
                  <div className="relative w-32 aspect-video rounded-xl overflow-hidden shrink-0 bg-[var(--rh-surface-2)]">
                    <img
                      src={video.thumbnail_url}
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <h3 className="text-xs font-bold text-[var(--rh-text)] line-clamp-2 leading-snug">
                      {video.title}
                    </h3>
                    <p className="text-[11px] text-[var(--rh-muted)] mt-1 truncate">
                      {video.channel?.name || 'Creator'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {restVideos.length > 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {restVideos.slice(3).map((video) => renderVideoCard(video))}
            </div>
          )}
        </div>
      )}

      {/* Layout 3: Cinema Wide 2-Column Showcase */}
      {activeTheme.layoutStyle === 'cinema' && (
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedVideos.map((video) => renderVideoCard(video, true))}
        </div>
      )}

      {/* Layout 4: Compact High-Density Studio Cards */}
      {activeTheme.layoutStyle === 'compact' && (
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {displayedVideos.map((video) => renderVideoCard(video, true))}
        </div>
      )}

      {/* Layout 5: Classic Balanced Grid */}
      {activeTheme.layoutStyle === 'grid' && (
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayedVideos.map((video) => renderVideoCard(video))}
        </div>
      )}
    </div>
  );
};
