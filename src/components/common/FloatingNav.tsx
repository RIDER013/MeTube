import React, { useState } from 'react';
import { Compass, Sparkles, Plus, Users, Library, Video, Flame, Radio, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface FloatingNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenUpload: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ currentTab, setCurrentTab, onOpenUpload }) => {
  const { appMode } = useAuth();
  const [showQuickMenu, setShowQuickMenu] = useState(false);

  // Viewer Mode: Feed (universe), Explore, Spaces, Vault
  // Creator Mode: Adds Create (+) in center
  const navItems = appMode === 'creator' ? [
    { id: 'universe', label: 'Feed', icon: Sparkles },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'create', label: 'Create', icon: Plus, isAction: true },
    { id: 'spaces', label: 'Spaces', icon: Users },
    { id: 'vault', label: 'Vault', icon: Library },
  ] : [
    { id: 'universe', label: 'Feed', icon: Sparkles },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'spaces', label: 'Spaces', icon: Users },
    { id: 'vault', label: 'Vault', icon: Library },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
      {/* Quick Action Radial / Popup Menu (Creator Mode only) */}
      {showQuickMenu && appMode === 'creator' && (
        <div className="mb-4 flex flex-col gap-2.5 p-3 bg-slate-950/95 backdrop-blur-2xl border border-slate-800 rounded-3xl shadow-2xl shadow-red-950/40 animate-fade-in w-56">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 px-2">
            <span className="text-[11px] font-extrabold text-purple-400 uppercase tracking-widest">Creator Studio Actions</span>
            <button onClick={() => setShowQuickMenu(false)} className="p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => { setShowQuickMenu(false); onOpenUpload(); }}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-900 text-xs font-semibold text-slate-200 transition-colors text-left"
          >
            <Video className="w-4 h-4 text-red-500" />
            <span>Upload Video</span>
          </button>
          <button
            onClick={() => { setShowQuickMenu(false); setCurrentTab('shorts'); }}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-900 text-xs font-semibold text-slate-200 transition-colors text-left"
          >
            <Flame className="w-4 h-4 text-purple-400" />
            <span>Post Short</span>
          </button>
          <button
            onClick={() => { setShowQuickMenu(false); setCurrentTab('spaces'); }}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-900 text-xs font-semibold text-slate-200 transition-colors text-left"
          >
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Go Live in Space</span>
          </button>
        </div>
      )}

      {/* Floating Glass Pill Bar */}
      <nav className="flex items-center gap-1.5 p-2 bg-slate-950/90 backdrop-blur-2xl border border-slate-800/80 rounded-full shadow-2xl shadow-red-950/30">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          if (item.isAction) {
            return (
              <button
                key={item.id}
                onClick={() => setShowQuickMenu(!showQuickMenu)}
                className={`w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white flex items-center justify-center shadow-lg shadow-red-600/40 hover:scale-110 transition-all duration-300 ${showQuickMenu ? 'rotate-45' : ''}`}
                title="Creator Quick Actions"
              >
                <Icon className="w-6 h-6" />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => { setShowQuickMenu(false); setCurrentTab(item.id); }}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-red-600/20 to-purple-600/20 border border-red-500/40 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-red-500 animate-pulse' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
