import React, { useState } from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Compass, Cpu, Car, Utensils, Code2, Gamepad2, Music2, BookOpen, CheckCircle2 } from 'lucide-react';

interface ExploreHubProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const ExploreHub: React.FC<ExploreHubProps> = ({ onSelectVideo, onSelectChannel }) => {
  const { videos } = useVideos();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    { name: 'All', icon: Compass },
    { name: 'Technology', icon: Cpu },
    { name: 'Automotive', icon: Car },
    { name: 'Coding', icon: Code2 },
    { name: 'Cooking', icon: Utensils },
    { name: 'Gaming', icon: Gamepad2 },
    { name: 'Music', icon: Music2 },
    { name: 'Education', icon: BookOpen },
  ];

  const filteredVideos = selectedCategory === 'All' 
    ? videos 
    : videos.filter((v: Video) => v.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="flex-1 pb-32 px-4 lg:px-12 pt-6 space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-purple-600 flex items-center justify-center shadow-lg shadow-red-600/30">
          <Compass className="w-6 h-6 text-white animate-spin-slow" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Explore RIDERTub Universe</h1>
          <p className="text-xs text-purple-400">Discover categorized masterclasses, builds, and developer tutorials</p>
        </div>
      </div>

      {/* Visual Category Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`p-4 rounded-3xl border flex flex-col items-center justify-center gap-3 transition-all duration-300 ${
                isSelected
                  ? 'bg-gradient-to-tr from-red-600/30 to-purple-600/30 border-red-500 shadow-xl shadow-red-600/20 text-white scale-105'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <Icon className={`w-6 h-6 ${isSelected ? 'text-red-400' : 'text-slate-400'}`} />
              <span className="text-xs font-bold tracking-wide">{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Video Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white">
          {selectedCategory} Streams ({filteredVideos.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVideos.map((video: Video) => (
            <div
              key={video.id}
              onClick={() => onSelectVideo(video)}
              className="group flex flex-col space-y-3 cursor-pointer bg-slate-900/60 border border-slate-800 p-4 rounded-3xl hover:border-red-500/40 transition-all shadow-xl"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950">
                <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/80 backdrop-blur-sm text-white text-[10px] font-bold rounded">
                  {video.duration_formatted}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-red-400 transition-colors">
                  {video.title}
                </h3>
                <p
                  className="text-xs text-slate-400 flex items-center gap-1 font-medium hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (video.channel_id) onSelectChannel(video.channel_id);
                  }}
                >
                  <span>{video.channel?.name}</span>
                  {video.channel?.verified && <CheckCircle2 className="w-3 h-3 text-red-500 fill-red-500/20" />}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500 pt-0.5">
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
