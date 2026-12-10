import React, { useState } from 'react';
import { useVideos } from '../context/VideoContext';
import { WatchRoom, Video } from '../types';
import { Users, Play, Send, Plus } from 'lucide-react';

interface SpacesHubProps {
  onSelectVideo: (video: Video) => void;
}

export const SpacesHub: React.FC<SpacesHubProps> = () => {
  const { watchRooms, createWatchRoom, videos } = useVideos();
  const [activeRoom, setActiveRoom] = useState<WatchRoom | null>(watchRooms[0] || null);
  const [chatInput, setChatInput] = useState('');
  const [roomTitleInput, setRoomTitleInput] = useState('');
  const [selectedVideoId, setSelectedVideoId] = useState(videos[0]?.id || '');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeRoom) return;
    const newMsg = {
      id: 'm-' + Date.now(),
      user_name: 'AlexRider',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    activeRoom.messages.push(newMsg);
    setChatInput('');
    setActiveRoom({ ...activeRoom });
  };

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomTitleInput.trim()) return;
    const video = videos.find((v: Video) => v.id === selectedVideoId) || videos[0];
    const newRoom: WatchRoom = {
      id: 'room-' + Date.now(),
      code: 'RIDER-' + Math.floor(1000 + Math.random() * 9000),
      title: roomTitleInput,
      host_id: 'usr-me',
      host_name: 'AlexRider',
      video_id: video.id,
      video,
      current_time: 0,
      is_playing: true,
      participants: [
        { id: 'usr-me', name: 'AlexRider', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200' },
        { id: 'usr-2', name: 'CyberPilot', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' }
      ],
      messages: [
        { id: 'm-0', user_name: 'System', text: 'Space created successfully. Enjoy watching together beyond limits!', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ],
      created_at: new Date().toISOString()
    };
    createWatchRoom(newRoom);
    setActiveRoom(newRoom);
    setRoomTitleInput('');
    setShowCreateModal(false);
  };

  return (
    <div className="flex-1 pb-32 px-4 lg:px-12 pt-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-red-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-extrabold text-white">RIDERTub Spaces (Watch Together)</h1>
            <p className="text-xs text-purple-400">Synchronized video watch parties with real-time chat and shared playback</p>
          </div>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl shadow-xl shadow-red-600/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Create Watch Space</span>
        </button>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Create Synchronized Watch Space</h3>
            <form onSubmit={handleCreateRoom} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Space Title *</label>
                <input
                  type="text"
                  required
                  value={roomTitleInput}
                  onChange={e => setRoomTitleInput(e.target.value)}
                  placeholder="e.g., Cyberpunk WebGPU Shaders Sync"
                  className="w-full h-11 px-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Select Masterclass Video</label>
                <select
                  value={selectedVideoId}
                  onChange={e => setSelectedVideoId(e.target.value)}
                  className="w-full h-11 px-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white focus:outline-none focus:border-purple-500"
                >
                  {videos.map((v: Video) => (
                    <option key={v.id} value={v.id}>{v.title}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 rounded-2xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-purple-600 text-xs font-semibold text-white rounded-2xl shadow-lg shadow-red-600/30"
                >
                  Launch Space
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeRoom ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex items-center justify-center">
              <img src={activeRoom.video?.thumbnail_url} alt={activeRoom.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-red-600 to-purple-600 text-white flex items-center justify-center shadow-xl shadow-red-600/40">
                  <Play className="w-8 h-8 fill-white ml-1" />
                </div>
              </div>
              <span className="absolute top-4 left-4 px-3.5 py-1.5 bg-red-600/90 backdrop-blur-md text-white text-xs font-bold rounded-full">
                Space Code: {activeRoom.code}
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3 shadow-xl">
              <h2 className="text-lg font-bold text-white">{activeRoom.title}</h2>
              <p className="text-xs text-slate-400">Host: <span className="text-white font-medium">{activeRoom.host_name}</span></p>
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  {activeRoom.participants.map((p: any, i: number) => (
                    <img key={i} src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full object-cover border-2 border-slate-950" title={p.name} />
                  ))}
                </div>
                <span className="text-xs text-slate-400">{activeRoom.participants.length} riders in sync</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl flex flex-col h-[520px] shadow-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-400" />
                <span>Space Live Chat</span>
              </h3>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full font-bold">Synced</span>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 divide-y divide-slate-800/40">
              {activeRoom.messages.map((msg: any) => (
                <div key={msg.id} className="pt-3 first:pt-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400">{msg.user_name}</span>
                    <span className="text-[10px] text-slate-500">{msg.time}</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1">{msg.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Broadcast to space..."
                className="flex-1 h-11 px-4 bg-slate-900 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="px-5 h-11 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl transition-colors flex items-center justify-center shadow-lg shadow-purple-600/20"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="py-20 text-center text-slate-400 text-xs">
          No watch spaces active. Create one to start watching together beyond limits!
        </div>
      )}
    </div>
  );
};
