import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { History as HistoryIcon, Trash2 } from 'lucide-react';

interface HistoryProps {
  onSelectVideo: (video: Video) => void;
}

export const History: React.FC<HistoryProps> = ({ onSelectVideo }) => {
  const { videos } = useVideos();

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
            <HistoryIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-extrabold text-white">Watch History</h1>
            <p className="text-xs text-slate-400">Videos you have watched recently on MeTube</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-semibold text-slate-300 rounded-xl transition-colors">
          <Trash2 className="w-4 h-4 text-red-500" />
          <span>Clear All History</span>
        </button>
      </div>

      <div className="space-y-4">
        {videos.map((video: Video) => (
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
            <div className="flex-1 flex flex-col justify-center space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-red-400">{video.title}</h3>
              <p className="text-xs text-slate-400">{video.channel?.name}</p>
              <p className="text-xs text-slate-500">Watched today at 2:45 PM</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
