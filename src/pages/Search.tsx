import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Search as SearchIcon, CheckCircle2 } from 'lucide-react';

interface SearchProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const Search: React.FC<SearchProps> = ({ onSelectVideo, onSelectChannel }) => {
  const { videos, searchQuery } = useVideos();

  const results = videos.filter((v: Video) =>
    v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
        <SearchIcon className="w-6 h-6 text-red-500" />
        <div>
          <h1 className="text-lg font-bold text-white">Search Results for "{searchQuery}"</h1>
          <p className="text-xs text-slate-400">Found {results.length} matching videos</p>
        </div>
      </div>

      <div className="space-y-4">
        {results.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs">
            No videos found matching "{searchQuery}". Try searching for WebGPU, Automotive, or Coding.
          </div>
        ) : (
          results.map((video: Video) => (
            <div
              key={video.id}
              onClick={() => onSelectVideo(video)}
              className="flex flex-col sm:flex-row gap-4 p-4 bg-slate-900 border border-slate-800 rounded-3xl hover:border-red-500/50 transition-all cursor-pointer group"
            >
              <div className="relative w-full sm:w-64 aspect-video rounded-2xl overflow-hidden bg-slate-950 shrink-0">
                <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 text-white text-[10px] font-bold rounded">
                  {video.duration_formatted}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center space-y-2">
                <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                  {video.title}
                </h3>
                <p
                  className="text-xs text-slate-400 flex items-center gap-1.5 font-medium hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (video.channel_id) onSelectChannel(video.channel_id);
                  }}
                >
                  <span>{video.channel?.name}</span>
                  {video.channel?.verified && <CheckCircle2 className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{(video.views_count / 1000).toFixed(1)}k views</span>
                  <span aria-hidden="true">·</span>
                  <span>{new Date(video.created_at).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">{video.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
