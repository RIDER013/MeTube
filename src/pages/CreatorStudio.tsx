import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { BarChart3, Eye, ThumbsUp, Users, Clock, Video as VideoIcon, PlusCircle } from 'lucide-react';

interface CreatorStudioProps {
  onOpenUpload: () => void;
}

export const CreatorStudio: React.FC<CreatorStudioProps> = ({ onOpenUpload }) => {
  const { videos } = useVideos();

  const totalViews = videos.reduce((acc: number, v: Video) => acc + v.views_count, 0);
  const totalLikes = videos.reduce((acc: number, v: Video) => acc + v.likes_count, 0);

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-extrabold text-white">Creator Studio Dashboard</h1>
            <p className="text-xs text-slate-400">Manage your channel content, analytics, and audience growth</p>
          </div>
        </div>
        <button
          onClick={onOpenUpload}
          className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-red-600/30 transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Upload New Video</span>
        </button>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Channel Views</span>
            <Eye className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">{totalViews.toLocaleString()}</p>
          <p className="text-xs text-emerald-400 font-medium">+18.4% this month</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Subscribers</span>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">142,500</p>
          <p className="text-xs text-emerald-400 font-medium">+1,240 new subs</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Watch Time (Hours)</span>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">12,840</p>
          <p className="text-xs text-emerald-400 font-medium">+12.1% growth</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Likes</span>
            <ThumbsUp className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">{totalLikes.toLocaleString()}</p>
          <p className="text-xs text-emerald-400 font-medium">98.2% positive rating</p>
        </div>
      </div>

      {/* Videos Management Table */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <VideoIcon className="w-5 h-5 text-red-500" />
          <span>Published Videos ({videos.length})</span>
        </h2>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400 uppercase tracking-wider bg-slate-950/50">
                  <th className="p-4">Video</th>
                  <th className="p-4">Visibility</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Views</th>
                  <th className="p-4">Likes</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-xs">
                {videos.map((video: Video) => (
                  <tr key={video.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img src={video.thumbnail_url} alt={video.title} className="w-16 aspect-video rounded-xl object-cover" />
                      <span className="font-semibold text-white line-clamp-1 max-w-md">{video.title}</span>
                    </td>
                    <td className="p-4 capitalize text-slate-300 font-medium">{video.visibility}</td>
                    <td className="p-4 text-slate-300">{video.category}</td>
                    <td className="p-4 font-mono text-slate-200">{video.views_count.toLocaleString()}</td>
                    <td className="p-4 font-mono text-slate-200">{video.likes_count.toLocaleString()}</td>
                    <td className="p-4 text-slate-400">{new Date(video.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
