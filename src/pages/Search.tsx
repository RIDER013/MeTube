import React, { useState } from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Search as SearchIcon, CheckCircle2, BookmarkPlus, Play, Sparkles } from 'lucide-react';

interface SearchProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const Search: React.FC<SearchProps> = ({ onSelectVideo, onSelectChannel }) => {
  const { videos, searchQuery } = useVideos();
  const [savedCollections, setSavedCollections] = useState<string[]>([]);
  const [collectionSavedMsg, setCollectionSavedMsg] = useState(false);

  const results = videos.filter((v: Video) =>
    v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (v.chapters && v.chapters.some(c => c.title.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const handleSaveSmartCollection = () => {
    if (!searchQuery || savedCollections.includes(searchQuery)) return;
    setSavedCollections(prev => [...prev, searchQuery]);
    setCollectionSavedMsg(true);
    setTimeout(() => setCollectionSavedMsg(false), 2000);
  };

  return (
    <div className="flex-1 pb-32 px-4 lg:px-12 pt-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-purple-600 flex items-center justify-center shadow-lg shadow-red-600/30">
            <SearchIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-extrabold text-white">Smart Search for "{searchQuery || 'All'}"</h1>
            <p className="text-xs text-purple-400">Searching across titles, creators, skills, and in-video chapter timestamps</p>
          </div>
        </div>

        {searchQuery && (
          <button
            onClick={handleSaveSmartCollection}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl shadow-xl shadow-purple-600/30 transition-all"
          >
            <BookmarkPlus className="w-4 h-4" />
            <span>Save Search as Smart Collection</span>
          </button>
        )}
      </div>

      {collectionSavedMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold rounded-2xl flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          <span>Smart Collection saved successfully!</span>
        </div>
      )}

      <div className="space-y-6">
        {results.length === 0 ? (
          <div className="py-20 text-center text-slate-400 text-xs">
            No masterclasses found matching "{searchQuery}". Try searching for WebGPU, Automotive, or Coding.
          </div>
        ) : (
          results.map((video: Video) => (
            <div
              key={video.id}
              onClick={() => onSelectVideo(video)}
              className="flex flex-col sm:flex-row gap-6 p-6 bg-slate-900 border border-slate-800 rounded-3xl hover:border-purple-500/50 transition-all cursor-pointer group shadow-xl"
            >
              <div className="relative w-full sm:w-72 aspect-video rounded-2xl overflow-hidden bg-slate-950 shrink-0">
                <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/80 text-white text-[10px] font-bold rounded">
                  {video.duration_formatted}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center space-y-3">
                <h3 className="text-lg font-extrabold text-white group-hover:text-purple-300 transition-colors">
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

                {/* Chapter Timestamp Jump Chips */}
                {video.chapters && video.chapters.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-2 items-center">
                    <span className="text-[11px] text-purple-400 font-bold">Jump to chapter:</span>
                    {video.chapters.map((ch) => (
                      <button
                        key={ch.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectVideo(video);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-800 hover:border-purple-500 text-slate-200 text-xs font-mono rounded-xl transition-all"
                      >
                        <Play className="w-3 h-3 text-red-500 fill-red-500" />
                        <span>{ch.title} ({Math.floor(ch.start_seconds / 60)}:{Math.floor(ch.start_seconds % 60).toString().padStart(2, '0')})</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
