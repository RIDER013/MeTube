import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Library as LibraryIcon, History, Clock, ThumbsUp, BookOpen } from 'lucide-react';

interface LibraryProps {
  onSelectVideo: (video: Video) => void;
  setCurrentTab: (tab: string) => void;
}

export const Library: React.FC<LibraryProps> = ({ onSelectVideo, setCurrentTab }) => {
  const { videos, learningNotes } = useVideos();

  const sections = [
    { title: 'Watch History', icon: History, tab: 'history', count: 14 },
    { title: 'Watch Later', icon: Clock, tab: 'watch-later', count: 5 },
    { title: 'Liked Videos', icon: ThumbsUp, tab: 'liked', count: videos.length },
    { title: 'Saved Learning Notes (Skill Mode)', icon: BookOpen, tab: 'skill-mode', count: learningNotes.length },
  ];

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-8">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
          <LibraryIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">Your MeTube Library</h1>
          <p className="text-xs text-slate-400">Access your history, watch later queue, liked videos, and learning notes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sections.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <div
              key={idx}
              onClick={() => setCurrentTab(sec.tab)}
              className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-4 hover:border-red-500/50 transition-all cursor-pointer group shadow-xl"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-600/15 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors">{sec.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{sec.count} items saved</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-4 pt-6">
        <h2 className="text-lg font-bold text-white">Recently Watched Masterclasses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.slice(0, 4).map((video: Video) => (
            <div
              key={video.id}
              onClick={() => onSelectVideo(video)}
              className="group flex flex-col space-y-3 cursor-pointer bg-slate-900/40 p-3 rounded-2xl border border-slate-800"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950">
                <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 text-white text-[10px] font-bold rounded">
                  {video.duration_formatted}
                </span>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white line-clamp-2 group-hover:text-red-400">{video.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1">{video.channel?.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
