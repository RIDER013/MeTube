import React, { useState } from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { Flame, ThumbsUp, MessageSquare, Share2, Music, ChevronUp, ChevronDown } from 'lucide-react';

export const Shorts: React.FC = () => {
  const { shorts, likeVideo } = useVideos();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (shorts.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-400">
        <p>No vertical Shorts available. Upload one from the Creator Studio!</p>
      </div>
    );
  }

  const currentShort = shorts[currentIndex % shorts.length];

  const handleNext = () => setCurrentIndex((prev: number) => prev + 1);
  const handlePrev = () => setCurrentIndex((prev: number) => (prev > 0 ? prev - 1 : shorts.length - 1));

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 bg-slate-950">
      <div className="relative w-full max-w-sm aspect-[9/16] bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col justify-end">
        {/* Video Background / Preview */}
        <div className="absolute inset-0">
          <img
            src={currentShort.thumbnail_url}
            alt={currentShort.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-black/40" />
        </div>

        {/* Top Controls / Header */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500 fill-red-500" />
            <span className="text-xs font-bold tracking-wider uppercase">MyTube Shorts</span>
          </div>
        </div>

        {/* Right Action Stack */}
        <div className="absolute right-4 bottom-20 flex flex-col items-center gap-5 z-10">
          <button
            onClick={() => likeVideo(currentShort.id)}
            className="flex flex-col items-center gap-1 group"
          >
            <div className="w-12 h-12 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-800 flex items-center justify-center text-white group-hover:bg-red-600 transition-colors shadow-lg">
              <ThumbsUp className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-white">{currentShort.likes_count}</span>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-800 flex items-center justify-center text-white group-hover:bg-slate-800 transition-colors shadow-lg">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-white">42</span>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-800 flex items-center justify-center text-white group-hover:bg-slate-800 transition-colors shadow-lg">
              <Share2 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-white">Share</span>
          </button>
        </div>

        {/* Bottom Details & Navigation */}
        <div className="relative p-6 z-10 space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={currentShort.channel?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
              alt={currentShort.channel?.name || 'Channel'}
              className="w-10 h-10 rounded-full object-cover border-2 border-red-500 shadow-md"
            />
            <div>
              <p className="text-xs font-bold text-white">{currentShort.channel?.name}</p>
              <button className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white text-[10px] font-bold rounded-full mt-1 shadow-md transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-200 line-clamp-2 font-medium">
            {currentShort.title}
          </p>

          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <Music className="w-3.5 h-3.5 text-red-500 animate-spin" />
            <span>Original Audio - {currentShort.channel?.name}</span>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-slate-900/85 backdrop-blur-md text-white flex items-center justify-center hover:bg-slate-800 shadow-lg border border-slate-800"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-slate-900/85 backdrop-blur-md text-white flex items-center justify-center hover:bg-slate-800 shadow-lg border border-slate-800"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
