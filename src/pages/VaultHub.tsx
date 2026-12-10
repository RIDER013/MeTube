import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Library, History, Clock, ThumbsUp, BookOpen, Download } from 'lucide-react';

interface VaultHubProps {
  onSelectVideo: (video: Video) => void;
  setCurrentTab: (tab: string) => void;
}

export const VaultHub: React.FC<VaultHubProps> = ({ onSelectVideo, setCurrentTab }) => {
  const { videos, learningNotes } = useVideos();

  const vaultSections = [
    { title: 'Watch History', icon: History, tab: 'history', count: 14 },
    { title: 'Watch Later', icon: Clock, tab: 'watch-later', count: 5 },
    { title: 'Liked Masterclasses', icon: ThumbsUp, tab: 'liked', count: videos.length },
    { title: 'Skill Mode Notes', icon: BookOpen, tab: 'skill-mode', count: learningNotes.length },
    { title: 'Offline Downloads', icon: Download, tab: 'downloads', count: 3 },
  ];

  return (
    <div className="flex-1 pb-32 px-4 lg:px-12 pt-6 space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-purple-600 flex items-center justify-center shadow-lg shadow-red-600/30">
          <Library className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">RIDERTub My Vault</h1>
          <p className="text-xs text-purple-400">Access your history, watch queues, downloads, and skill notes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vaultSections.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <div
              key={idx}
              onClick={() => {
                if (sec.tab === 'skill-mode') setCurrentTab('skill-mode');
                else setCurrentTab('history');
              }}
              className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-4 hover:border-purple-500/50 transition-all cursor-pointer group shadow-xl"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600/20 to-purple-600/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">{sec.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{sec.count} items stored</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-4 pt-6">
        <h2 className="text-lg font-bold text-white">Continue Watching from Vault</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.slice(0, 4).map((video: Video) => (
            <div
              key={video.id}
              onClick={() => onSelectVideo(video)}
              className="group flex flex-col space-y-3 cursor-pointer bg-slate-900/40 p-3 rounded-3xl border border-slate-800"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950">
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
