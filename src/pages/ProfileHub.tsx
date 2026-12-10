import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Shield, CheckCircle2, Sparkles, Tv, Video, Clock, Lock, MessageSquare } from 'lucide-react';

export const ProfileHub: React.FC = () => {
  const { currentUser, appMode, toggleAppMode, updateUser } = useAuth();
  const [username, setUsername] = useState(currentUser.username);
  const [email, setEmail] = useState(currentUser.email);
  const [saved, setSaved] = useState(false);

  // Focus & Anti-Doomscroll Guard State
  const [doomscrollGuardEnabled, setDoomscrollGuardEnabled] = useState(true);
  const [sessionLimitMins, setSessionLimitMins] = useState(60);

  // Privacy & Messaging Controls State
  const [messagingPermission, setMessagingPermission] = useState<'everyone' | 'followers' | 'nobody'>('followers');
  const [profileVisibility, setProfileVisibility] = useState<'public' | 'private'>('public');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ username, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 pb-32 px-4 lg:px-12 pt-6 space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-purple-600 flex items-center justify-center shadow-lg shadow-red-600/30">
          <User className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">RIDERTub Profile & Clean Experience</h1>
          <p className="text-xs text-purple-400">Manage mode switcher, anti-doomscroll focus guard, and privacy controls</p>
        </div>
      </div>

      {/* Prominent Viewer Mode / Creator Mode Toggle Switch */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-900 to-purple-950/40 border border-purple-500/30 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/20 text-purple-300 text-xs font-bold border border-purple-500/40">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Platform Experience Mode</span>
          </div>
          <h3 className="text-lg font-bold text-white pt-1">
            {appMode === 'creator' ? 'Creator Club Mode Active' : 'Viewer Cinema Mode Active'}
          </h3>
          <p className="text-xs text-slate-400 max-w-md">
            {appMode === 'creator' 
              ? 'You have full access to video uploads, Creator Studio analytics, and live broadcasting tools.' 
              : 'Clutter-free streaming experience with clean feeds, Shorts, and Watch Parties.'}
          </p>
        </div>

        <button
          onClick={toggleAppMode}
          className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-xs shadow-xl transition-all duration-300 ${
            appMode === 'creator'
              ? 'bg-gradient-to-r from-red-600 to-purple-600 text-white shadow-purple-600/30 hover:scale-105'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
          }`}
        >
          {appMode === 'creator' ? <Video className="w-4 h-4" /> : <Tv className="w-4 h-4" />}
          <span>Switch to {appMode === 'creator' ? 'Viewer Mode' : 'Creator Mode'}</span>
        </button>
      </div>

      {/* Focus / Anti-Doomscroll Guard & Privacy Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-400" />
            <span>Anti-Doomscroll Focus Guard</span>
          </h3>
          <p className="text-xs text-slate-400">Set session watch timers and autoplay-off lock to protect your time.</p>
          <div className="space-y-3 pt-2">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs text-slate-300 font-medium">Enable Session Watch Timer</span>
              <input
                type="checkbox"
                checked={doomscrollGuardEnabled}
                onChange={(e) => setDoomscrollGuardEnabled(e.target.checked)}
                className="w-4 h-4 accent-purple-600 rounded cursor-pointer"
              />
            </label>
            <div>
              <span className="block text-xs text-slate-400 mb-1">Session Limit: {sessionLimitMins} mins</span>
              <input
                type="range"
                min={15}
                max={180}
                step={15}
                value={sessionLimitMins}
                onChange={(e) => setSessionLimitMins(Number(e.target.value))}
                className="w-full accent-purple-600 h-1.5 bg-slate-950 rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-red-500" />
            <span>Privacy & Messaging Controls</span>
          </h3>
          <p className="text-xs text-slate-400">Configure who can message you and your profile visibility.</p>
          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs text-slate-300 mb-1 font-medium">Who can message me</label>
              <select
                value={messagingPermission}
                onChange={(e) => setMessagingPermission(e.target.value as any)}
                className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="everyone">Everyone</option>
                <option value="followers">Followers Only</option>
                <option value="nobody">Nobody</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1 font-medium">Profile Visibility</label>
              <select
                value={profileVisibility}
                onChange={(e) => setProfileVisibility(e.target.value as any)}
                className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold rounded-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 shadow-xl">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-800">
          <img src={currentUser.avatar_url} alt={currentUser.username} className="w-20 h-20 rounded-full object-cover border-2 border-red-500 shadow-lg" />
          <div>
            <h3 className="text-lg font-bold text-white">{currentUser.username}</h3>
            <p className="text-xs text-slate-400">{currentUser.email}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-red-600/20 text-red-400 text-[10px] font-bold rounded-full uppercase tracking-wider">
              {appMode.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full h-11 px-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full h-11 px-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-purple-600/20 transition-all"
          >
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};
