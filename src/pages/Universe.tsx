import React, { useState } from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Play, Sparkles, Flame, CheckCircle2, SlidersHorizontal, Info, ShieldCheck, X, Award, Radio } from 'lucide-react';
import { CreatorPulseBar } from '../components/common/CreatorPulseBar';

interface UniverseProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
  setCurrentTab: (tab: string) => void;
}

export const Universe: React.FC<UniverseProps> = ({ onSelectVideo, onSelectChannel, setCurrentTab }) => {
  const { videos, shorts } = useVideos();
  const spotlightVideo = videos[0];
  const widescreenVideos = videos.filter((v: Video) => !v.is_short);

  // My Feed Control State
  const [showFeedControl, setShowFeedControl] = useState(false);
  const [techMood, setTechMood] = useState(80);
  const [hideRepeated, setHideRepeated] = useState(true);
  const [newCreatorsOnly, setNewCreatorsOnly] = useState(false);
  const [followingOnly, setFollowingOnly] = useState(false);

  // 'Why this?' Transparency Popover State
  const [activeWhyVideo, setActiveWhyVideo] = useState<Video | null>(null);

  // Filter videos based on controls
  const filteredVideos = widescreenVideos.filter((v: Video) => {
    if (newCreatorsOnly && (v.channel?.subscribers_count || 0) > 1000) return false;
    return true;
  });

  const risingCreators = widescreenVideos.filter((v: Video) => (v.channel?.subscribers_count || 0) < 50000);

  return (
    <div className="flex-1 pb-32 space-y-8 relative">
      {/* Creator Pulse Stories Strip */}
      <CreatorPulseBar
        onSelectChannel={onSelectChannel}
        onOpenLive={(channel) => {
          onSelectChannel(channel.id);
          setCurrentTab('spaces');
        }}
      />

      <div className="px-4 lg:px-12 max-w-7xl mx-auto space-y-10">
        {/* My Feed Control Trigger Bar */}
        <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 p-4 rounded-3xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-purple-600 flex items-center justify-center shadow-md">
              <SlidersHorizontal className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">My Feed Control & Algorithm Transparency</h3>
              <p className="text-[11px] text-purple-400">You control your discovery algorithm. Zero black-box manipulation.</p>
            </div>
          </div>
          <button
            onClick={() => setShowFeedControl(!showFeedControl)}
            className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-purple-600/20 transition-all"
          >
            {showFeedControl ? 'Hide Controls' : 'Tune Algorithm'}
          </button>
        </div>

        {/* Collapsible My Feed Control Drawer */}
        {showFeedControl && (
          <div className="p-6 bg-slate-900 border border-purple-500/40 rounded-3xl space-y-6 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Algorithmic Tuning Matrix</span>
              </h4>
              <button onClick={() => setShowFeedControl(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>Tech & AI Depth Slider</span>
                  <span className="text-purple-400 font-mono">{techMood}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={techMood}
                  onChange={(e) => setTechMood(Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer h-2 bg-slate-950 rounded-full"
                />
              </div>

              <div className="space-y-4">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-semibold text-slate-300">Hide Repeated Videos</span>
                  <input
                    type="checkbox"
                    checked={hideRepeated}
                    onChange={(e) => setHideRepeated(e.target.checked)}
                    className="w-4 h-4 accent-red-600 rounded cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-semibold text-slate-300">Rising / New Creators Only (&lt;1K subs)</span>
                  <input
                    type="checkbox"
                    checked={newCreatorsOnly}
                    onChange={(e) => setNewCreatorsOnly(e.target.checked)}
                    className="w-4 h-4 accent-red-600 rounded cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-semibold text-slate-300">Following Only Filter</span>
                  <input
                    type="checkbox"
                    checked={followingOnly}
                    onChange={(e) => setFollowingOnly(e.target.checked)}
                    className="w-4 h-4 accent-red-600 rounded cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Top Spotlight Card */}
        {spotlightVideo && (
          <div className="relative rounded-3xl overflow-hidden border border-slate-800/80 bg-slate-900 shadow-2xl group">
            <div className="absolute inset-0">
              <img src={spotlightVideo.thumbnail_url} alt={spotlightVideo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/50 to-transparent" />
            </div>

            <div className="relative z-10 p-6 lg:p-12 max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/20 text-red-400 text-xs font-bold border border-red-500/40 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>RIDERTub Spotlight</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
                {spotlightVideo.title}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">
                {spotlightVideo.description}
              </p>

              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={() => onSelectVideo(spotlightVideo)}
                  className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white font-bold text-xs rounded-2xl shadow-xl shadow-red-600/30 hover:scale-105 transition-all"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Watch Spotlight Now</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Rising Creators Spotlight Shelf */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-400" />
              <span>Rising Creators Spotlight (Fair Organic Reach)</span>
            </h2>
            <span className="text-xs text-slate-400">Small independent creators getting guaranteed discovery</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {risingCreators.slice(0, 3).map((video: Video) => (
              <div
                key={'rising-' + video.id}
                onClick={() => onSelectVideo(video)}
                className="group p-4 bg-gradient-to-br from-slate-900 to-purple-950/20 border border-purple-500/30 rounded-3xl cursor-pointer hover:border-purple-500 transition-all shadow-xl space-y-3"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950">
                  <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-purple-600/90 text-white text-[10px] font-bold rounded-lg uppercase tracking-wider">
                    Rising Creator Boost
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white line-clamp-1 group-hover:text-purple-300">{video.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{video.channel?.name} · {(video.channel?.subscribers_count || 1200).toLocaleString()} subs</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Swipeable Shorts Reels Deck */}
        {shorts.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500 animate-pulse" />
                <span>Shorts Reels Deck</span>
              </h2>
              <button onClick={() => setCurrentTab('shorts')} className="text-xs font-semibold text-purple-400 hover:text-purple-300">
                Explore All Shorts →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 overflow-x-auto pb-2">
              {shorts.map((shortVideo: Video) => (
                <div
                  key={shortVideo.id}
                  onClick={() => setCurrentTab('shorts')}
                  className="relative aspect-[9/16] rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer group shadow-xl shrink-0"
                >
                  <img src={shortVideo.thumbnail_url} alt={shortVideo.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4">
                    <span className="text-[10px] bg-red-600/90 text-white font-bold px-2.5 py-0.5 rounded-full w-max mb-1.5 shadow-md">
                      {(shortVideo.views_count / 1000).toFixed(1)}k views
                    </span>
                    <p className="text-xs font-bold text-white line-clamp-2">{shortVideo.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full-Bleed Vertical / Cinema Snap Cards Feed with 'Why this?' badge */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>Cinema & Creator Club Feed</span>
            </h2>
            <span className="text-xs text-slate-400 font-mono">Immersive 4K Streaming</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredVideos.map((video: Video) => (
              <div
                key={video.id}
                onClick={() => onSelectVideo(video)}
                className="group relative rounded-[32px] overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl cursor-pointer hover:border-purple-500/50 transition-all duration-500 flex flex-col justify-end aspect-[16/10]"
              >
                {/* Full-bleed Background Image */}
                <div className="absolute inset-0">
                  <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/40 to-transparent" />
                </div>

                {/* 'Why this?' Transparency Badge */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveWhyVideo(video);
                  }}
                  className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 bg-black/70 hover:bg-purple-600/80 backdrop-blur-md text-purple-300 hover:text-white text-[11px] font-bold rounded-full border border-purple-500/40 transition-colors shadow-lg"
                  title="Why was this recommended?"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Why this?</span>
                </button>

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="px-3 py-1 bg-purple-600/80 backdrop-blur-md text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                    {video.category}
                  </span>
                  <span className="px-3 py-1 bg-black/70 backdrop-blur-md text-white text-[10px] font-bold rounded-full font-mono">
                    {video.duration_formatted}
                  </span>
                </div>

                {/* Bottom Details Content */}
                <div className="relative z-10 p-6 space-y-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight line-clamp-1 group-hover:text-purple-300 transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs">
                    <div
                      className="flex items-center gap-2 text-slate-300 hover:text-white font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (video.channel_id) onSelectChannel(video.channel_id);
                      }}
                    >
                      <img src={video.channel?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'} alt="Creator" className="w-6 h-6 rounded-full object-cover border border-slate-700" />
                      <span>{video.channel?.name}</span>
                      {video.channel?.verified && <CheckCircle2 className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />}
                    </div>
                    <span className="text-slate-400 font-mono">{(video.views_count / 1000).toFixed(1)}k views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 'Why this video?' Transparency Popover Modal */}
      {activeWhyVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl w-full max-w-md p-6 space-y-5 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Info className="w-5 h-5 text-purple-400" />
                <span>Algorithm Transparency ('Why This Video?')</span>
              </h3>
              <button onClick={() => setActiveWhyVideo(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <p className="font-semibold text-white">Why "{activeWhyVideo.title}" was shown to you:</p>
              <ul className="space-y-2 list-disc pl-4 text-slate-300">
                <li>Matches your interest in <span className="text-purple-400 font-bold">{activeWhyVideo.category}</span></li>
                <li>High audience completion rate (<span className="text-emerald-400 font-mono">84%</span>)</li>
                <li>Rising Creator organic discovery boost (<span className="text-purple-300">&lt;5K subs</span>)</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={() => {
                  setActiveWhyVideo(null);
                }}
                className="px-5 py-2.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 font-bold rounded-2xl text-xs transition-colors"
              >
                Show Less Like This
              </button>
              <button
                onClick={() => setActiveWhyVideo(null)}
                className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-purple-600 text-white font-bold rounded-2xl text-xs shadow-lg"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
