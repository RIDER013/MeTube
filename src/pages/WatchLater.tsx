import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Clock } from 'lucide-react';

interface WatchLaterProps {
  onSelectVideo: (video: Video) => void;
}

export const WatchLater: React.FC<WatchLaterProps> = ({ onSelectVideo }) => {
  const { videos } = useVideos();

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-6">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">Watch Later Queue</h1>
          <p className="text-xs text-slate-400">Videos saved to your queue for later viewing</p>
        </div>
      </div>

      <div className="space-y-4">
        {videos.slice(0, 3).map((video: Video) => (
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
              <p className="text-xs text-slate-500">{(video.views_count / 1000).toFixed(1)}k views</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
