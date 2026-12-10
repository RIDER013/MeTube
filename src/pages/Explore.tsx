import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Compass, Flame, TrendingUp, CheckCircle2 } from 'lucide-react';

interface ExploreProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const Explore: React.FC<ExploreProps> = ({ onSelectVideo, onSelectChannel }) => {
  const { videos } = useVideos();
  const trendingVideos = [...videos].sort((a, b) => b.views_count - a.views_count);

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-8">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
          <Compass className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">Explore Trending Content</h1>
          <p className="text-xs text-slate-400">Discover top-rated masterclasses, automotive builds, and tech tutorials</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {['Trending', 'Technology', 'Automotive', 'Coding'].map((category, idx) => (
          <div key={idx} className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-4 hover:border-red-500/50 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-500 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">{category}</p>
              <p className="text-[11px] text-slate-400">Active feed</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-red-500" />
          <span>Top Trending Masterclasses</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingVideos.map((video: Video) => (
            <div
              key={video.id}
              onClick={() => onSelectVideo(video)}
              className="group flex flex-col space-y-3 cursor-pointer bg-slate-900/60 border border-slate-800 p-4 rounded-3xl hover:border-red-500/40 transition-all"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950">
                <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/80 text-white text-[10px] font-bold rounded">
                  {video.duration_formatted}
                </span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-red-400 transition-colors">
                  {video.title}
                </h3>
                <p
                  className="text-xs text-slate-400 mt-1 flex items-center gap-1 font-medium hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (video.channel_id) onSelectChannel(video.channel_id);
                  }}
                >
                  <span>{video.channel?.name}</span>
                  {video.channel?.verified && <CheckCircle2 className="w-3 h-3 text-red-500 fill-red-500/20" />}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                  <span>{(video.views_count / 1000).toFixed(1)}k views</span>
                  <span aria-hidden="true">·</span>
                  <span>{video.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
