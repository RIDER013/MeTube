import React from 'react';
import { ArrowLeft, FolderPlus, ListVideo } from 'lucide-react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';

interface SavedProps {
  setCurrentTab: (tab: string) => void;
  onSelectVideo?: (video: Video) => void;
}

export const Saved: React.FC<SavedProps> = ({ setCurrentTab }) => {
  const { videos } = useVideos();

  const savedPlaylists = [
    { id: 'sp-1', title: 'Esports & Valorant Mastery', count: 12, thumbnail: videos[0]?.thumbnail_url || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400', updated: '2 days ago' },
    { id: 'sp-2', title: 'AI & NextGen Coding', count: 8, thumbnail: videos[1]?.thumbnail_url || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400', updated: 'Yesterday' },
    { id: 'sp-3', title: 'Lo-Fi Chill & Focus Beats', count: 24, thumbnail: videos[2]?.thumbnail_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400', updated: 'Last week' },
  ];

  return (
    <div className="flex-1 p-4 lg:p-6 space-y-6 pt-3 lg:pt-5 bg-[var(--rh-bg)] text-[var(--rh-text)] transition-colors duration-300">
      {/* Top Bar with Back Arrow and Styled Title Ribbon */}
      <div className="flex items-center justify-between pb-3 border-b border-[var(--rh-border)]">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => setCurrentTab('home')}
            className="w-9 h-9 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-[var(--rh-accent)] rounded-xl flex items-center justify-center text-[var(--rh-text)] transition-all cursor-pointer shadow-sm shrink-0"
            title="Back"
          >
            <ArrowLeft className="w-4 h-4 text-[var(--rh-accent)]" />
          </button>
          <div className="flex items-end gap-2.5 truncate">
            <span className="text-[10px] font-medium text-[var(--rh-muted)] uppercase tracking-wide shrink-0 pb-0.5">welcome</span>
            <span className="text-base font-black text-[var(--rh-text)] uppercase shrink-0">TO</span>
            <span className="text-sm sm:text-base font-black italic tracking-wider uppercase bg-gradient-to-r from-amber-400 via-rose-500 to-amber-300 bg-clip-text text-transparent shrink-0">
              <span className="font-serif">尺丨ᗪ乇尺</span>
            </span>
            <span className="text-sm sm:text-base font-extrabold tracking-widest text-[var(--rh-text)] uppercase font-mono truncate opacity-90">LIBRARY</span>
          </div>
        </div>
      </div>

      {/* Content Area: Saved Playlists */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[var(--rh-text)] flex items-center gap-2">
            <ListVideo className="w-4 h-4 text-[var(--rh-accent)]" />
            <span>Saved Playlists & Collections</span>
          </h2>
          <button
            type="button"
            className="px-3 py-1.5 bg-[var(--rh-surface)] border border-[var(--rh-border)] hover:border-[var(--rh-accent)] rounded-xl text-xs font-semibold text-[var(--rh-accent)] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <FolderPlus className="w-3.5 h-3.5" />
            <span>New Playlist</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedPlaylists.map((pl) => (
            <div
              key={pl.id}
              className="p-3 bg-[var(--rh-surface)] border border-[var(--rh-border)] rounded-2xl space-y-3 hover:border-[var(--rh-accent)] transition-all group cursor-pointer shadow-sm"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black/40">
                <img
                  src={pl.thumbnail}
                  alt={pl.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <ListVideo className="w-3.5 h-3.5 text-[var(--rh-accent)]" />
                    {pl.count} videos
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[var(--rh-text)] group-hover:text-[var(--rh-accent)] transition-colors truncate">
                  {pl.title}
                </h3>
                <p className="text-[11px] text-[var(--rh-muted)] mt-0.5">Updated {pl.updated}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
