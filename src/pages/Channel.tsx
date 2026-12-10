import React, { useState } from 'react';
import { Channel, Video } from '../types';
import { useVideos } from '../context/VideoContext';
import { CheckCircle2 } from 'lucide-react';

interface ChannelProps {
  channelId: string;
  onSelectVideo: (video: Video) => void;
}

export const ChannelPage: React.FC<ChannelProps> = ({ channelId, onSelectVideo }) => {
  const { videos } = useVideos();
  const [activeTab, setActiveTab] = useState<'videos' | 'shorts' | 'about'>('videos');

  const channelVideos = videos.filter((v: Video) => v.channel_id === channelId);
  const channel: Channel = channelVideos[0]?.channel || {
    id: channelId,
    user_id: 'usr-1',
    name: 'NeuralCraft Studio',
    handle: '@neuralcraft',
    description: 'Exploring generative artificial intelligence and neural rendering.',
    banner_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    subscribers_count: 142500,
    verified: true,
    created_at: '2024-01-15T00:00:00Z'
  };

  const filteredVideos = channelVideos.filter((v: Video) => activeTab === 'shorts' ? v.is_short : !v.is_short);

  return (
    <div className="flex-1 pb-12">
      {/* Banner */}
      <div className="h-48 sm:h-64 w-full relative overflow-hidden bg-slate-900 border-b border-slate-800">
        <img src={channel.banner_url} alt={channel.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      {/* Channel Header Profile */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 -mt-16 relative z-10 flex flex-col sm:flex-row items-center sm:items-end gap-6 pb-6 border-b border-slate-800">
        <img
          src={channel.avatar_url}
          alt={channel.name}
          className="w-32 h-32 rounded-full object-cover border-4 border-slate-950 shadow-2xl bg-slate-900"
        />
        <div className="flex-1 text-center sm:text-left space-y-1">
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white flex items-center justify-center sm:justify-start gap-2">
            <span>{channel.name}</span>
            {channel.verified && <CheckCircle2 className="w-6 h-6 text-red-500 fill-red-500/20" />}
          </h1>
          <p className="text-xs text-slate-400 font-medium">{channel.handle} · {(channel.subscribers_count).toLocaleString()} subscribers · {channelVideos.length} videos</p>
          <p className="text-xs text-slate-300 max-w-xl mt-2">{channel.description}</p>
        </div>
        <button className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-full shadow-lg shadow-red-600/30 transition-all">
          Subscribe
        </button>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-6">
        <div className="flex items-center gap-6 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('videos')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'videos' ? 'border-red-600 text-red-500' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Videos
          </button>
          <button
            onClick={() => setActiveTab('shorts')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'shorts' ? 'border-red-600 text-red-500' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Shorts
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'about' ? 'border-red-600 text-red-500' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            About Channel
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-6">
        {activeTab === 'about' ? (
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-2xl space-y-4">
            <h3 className="text-base font-bold text-white">About {channel.name}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{channel.description}</p>
            <div className="pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-400">
              <p>Joined {new Date(channel.created_at).toLocaleDateString()}</p>
              <p>Total Channel Views: 1,452,000</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVideos.map((video: Video) => (
              <div
                key={video.id}
                onClick={() => onSelectVideo(video)}
                className="group flex flex-col space-y-3 cursor-pointer"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                  <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/80 text-white text-[10px] font-bold rounded">
                    {video.duration_formatted}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors line-clamp-2">
                    {video.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                    <span>{(video.views_count / 1000).toFixed(1)}k views</span>
                    <span aria-hidden="true">·</span>
                    <span>{new Date(video.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
