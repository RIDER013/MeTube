import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Shield, Users, Video as VideoIcon, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const Admin: React.FC = () => {
  const { videos } = useVideos();

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-8">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">Admin Moderation Dashboard</h1>
          <p className="text-xs text-slate-400">Platform governance, user accounts, reported content, and system metrics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Total Users</span>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">1,420,500</p>
          <p className="text-xs text-emerald-400 font-medium">Active platform users</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Total Videos</span>
            <VideoIcon className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">{videos.length}</p>
          <p className="text-xs text-emerald-400 font-medium">Published & indexed</p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Reported Items</span>
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-extrabold text-white font-mono">0</p>
          <p className="text-xs text-emerald-400 font-medium">All content compliant</p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Platform Status & Security RLS</span>
        </h2>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3 text-xs text-slate-300">
          <p><strong className="text-white">Supabase Authentication:</strong> Active and secured with Role-Based Access Control.</p>
          <p><strong className="text-white">Row Level Security (RLS):</strong> Enforced on tables (users, channels, videos, comments, watch_rooms).</p>
          <p><strong className="text-white">Video Storage Adapter:</strong> Supabase Storage & local mock fallback operational.</p>
        </div>
      </div>
    </div>
  );
};
