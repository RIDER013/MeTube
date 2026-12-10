import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { BarChart3, Eye, ThumbsUp, Users, Clock, Video as VideoIcon, PlusCircle, ShieldCheck, Award } from 'lucide-react';

interface CreatorStudioHubProps {
  onOpenUpload: () => void;
}

export const CreatorStudioHub: React.FC<CreatorStudioHubProps> = ({ onOpenUpload }) => {
  const { videos } = useVideos();

  const totalViews = videos.reduce((acc: number, v: Video) => acc + v.views_count, 0);
  const totalLikes = videos.reduce((acc: number, v: Video) => acc + v.likes_count, 0);

  return (
    <div className="flex-1 pb-32 px-4 lg:px-12 pt-6 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-purple-600 flex items-center justify-center shadow-lg shadow-red-600/30">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-extrabold text-white">RIDERTub Creator Studio</h1>
            <p className="text-xs text-purple-400">Manage your channel content, analytics, and transparent organic reach</p>
          </div>
        </div>
        <button
          onClick={onOpenUpload}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl shadow-xl shadow-red-600/30 transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Upload Masterclass</span>
        </button>
      </div>

      {/* Creator Fairness & Reach Insights Card */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-900 to-purple-950/40 border border-purple-500/40 rounded-3xl space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Creator Fairness & Reach Transparency</span>
          </h3>
          <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full">100% Transparent Reach</span>
        </div>
        <p className="text-xs text-slate-300">
          RIDERTub guarantees zero shadowbans and transparent organic algorithmic distribution. Your content is delivered directly to interested learners based on merit.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
            <p className="text-[11px] text-slate-400">Organic Discovery</p>
            <p className="text-lg font-extrabold text-white font-mono mt-0.5">94.2%</p>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
            <p className="text-[11px] text-slate-400">Audience Retention</p>
            <p className="text-lg font-extrabold text-emerald-400 font-mono mt-0.5">68.5%</p>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
            <p className="text-[11px] text-slate-400">Algorithm Standing</p>
            <p className="text-lg font-extrabold text-purple-300 font-mono mt-0.5">Verified Elite</p>
          </div>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Views</span>
            <Eye className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">{totalViews.toLocaleString()}</p>
          <p className="text-xs text-emerald-400 font-medium">+18.4% this month</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Subscribers</span>
            <Users className="w-5 h-5 text-purple-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">142,500</p>
          <p className="text-xs text-emerald-400 font-medium">+1,240 new riders</p>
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
          <span>Published Masterclasses ({videos.length})</span>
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
