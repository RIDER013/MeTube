import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Play, CheckCircle2, Sparkles } from 'lucide-react';

interface HomeProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectVideo, onSelectChannel }) => {
  const { videos, activeCategory, setActiveCategory } = useVideos();

  const categories = ['All', 'Technology', 'Automotive', 'Coding', 'Cooking', 'Gaming', 'Music'];

  const filteredVideos = videos.filter((v: Video) => {
    if (!v.is_short) {
      if (activeCategory === 'All') return true;
      return v.category === activeCategory;
    }
    return false;
  });

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-6">
      {/* Category Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {categories.map((cat: string) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-white text-slate-950 shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Hero Banner Feature */}
      {videos.length > 0 && activeCategory === 'All' && (
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-950 p-6 lg:p-10 flex flex-col md:flex-row items-center gap-6 shadow-2xl">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 text-red-400 text-xs font-bold border border-red-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Masterclass</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {videos[0].title}
            </h1>
            <p className="text-sm text-slate-400 line-clamp-2">
              {videos[0].description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => onSelectVideo(videos[0])}
                className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-red-600/30 transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Watch Now</span>
              </button>
            </div>
          </div>
          <div className="w-full md:w-96 aspect-video rounded-2xl overflow-hidden relative group cursor-pointer shadow-xl border border-slate-800" onClick={() => onSelectVideo(videos[0])}>
            <img
              src={videos[0].thumbnail_url}
              alt={videos[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </div>
            </div>
            <span className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 backdrop-blur-sm text-white text-[10px] font-bold rounded-md">
              {videos[0].duration_formatted}
            </span>
          </div>
        </div>
      )}

      {/* Video Grid */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Recommended Videos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVideos.map((video: Video) => (
            <div
              key={video.id}
              className="group flex flex-col space-y-3 cursor-pointer"
              onClick={() => onSelectVideo(video)}
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-lg">
                <img
                  src={video.thumbnail_url}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/80 backdrop-blur-sm text-white text-[10px] font-bold rounded-md">
                  {video.duration_formatted}
                </span>
              </div>

              {/* Meta Info */}
              <div className="flex gap-3">
                <img
                  src={video.channel?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
                  alt={video.channel?.name || 'Channel'}
                  className="w-10 h-10 rounded-full object-cover border border-slate-800 shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (video.channel_id) onSelectChannel(video.channel_id);
                  }}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-red-400 transition-colors leading-snug">
                    {video.title}
                  </h3>
                  <p
                    className="text-xs text-slate-400 hover:text-white mt-1 flex items-center gap-1 font-medium"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (video.channel_id) onSelectChannel(video.channel_id);
                    }}
                  >
                    <span>{video.channel?.name || 'Creator'}</span>
                    {video.channel?.verified && <CheckCircle2 className="w-3 h-3 text-red-500 fill-red-500/20" />}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span>{(video.views_count / 1000).toFixed(1)}k views</span>
                    <span aria-hidden="true">·</span>
                    <span>{new Date(video.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
