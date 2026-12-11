import React, { useState } from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { ThumbsUp, MessageSquare, Share2, Music, ChevronUp, ChevronDown, CheckCircle2 } from 'lucide-react';

export const Shorts: React.FC = () => {
  const { shorts, likeVideo } = useVideos();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (shorts.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-center text-[#aaa]">
        <p>No vertical Shorts available. Upload one from the Creator Studio!</p>
      </div>
    );
  }

  const currentShort = shorts[currentIndex % shorts.length];

  const handleNext = () => setCurrentIndex((prev: number) => prev + 1);
  const handlePrev = () => setCurrentIndex((prev: number) => (prev > 0 ? prev - 1 : shorts.length - 1));

  return (
    <div className="flex-1 relative w-full h-[calc(100vh-3.5rem)] bg-black overflow-hidden flex items-center justify-center">
      {/* Full Screen Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          src={currentShort.video_url}
          poster={currentShort.thumbnail_url}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />
      </div>

      {/* Right Action Stack */}
      <div className="absolute right-4 bottom-24 sm:bottom-20 flex flex-col items-center gap-6 z-20">
        <button
          onClick={() => likeVideo(currentShort.id)}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="w-12 h-12 rounded-full bg-[#272727]/85 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-red-600 transition-colors shadow-lg">
            <ThumbsUp className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-white">{currentShort.likes_count}</span>
        </button>

        <button className="flex flex-col items-center gap-1 group">
          <div className="w-12 h-12 rounded-full bg-[#272727]/85 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#3f3f3f] transition-colors shadow-lg">
            <MessageSquare className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-white">42</span>
        </button>

        <button className="flex flex-col items-center gap-1 group">
          <div className="w-12 h-12 rounded-full bg-[#272727]/85 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#3f3f3f] transition-colors shadow-lg">
            <Share2 className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-white">Share</span>
        </button>
      </div>

      {/* Bottom Details */}
      <div className="absolute bottom-6 left-4 right-20 sm:left-8 sm:right-28 z-20 space-y-3">
        <div className="flex items-center gap-3">
          <img
            src={currentShort.channel?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
            alt={currentShort.channel?.name || 'Channel'}
            className="w-10 h-10 rounded-full object-cover border-2 border-red-600 shadow-md"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white flex items-center gap-1">
              {currentShort.channel?.name}
              {currentShort.channel?.verified && <CheckCircle2 className="w-3.5 h-3.5 text-white fill-blue-500" />}
            </span>
            <button className="px-4 py-1.5 bg-white hover:bg-slate-200 text-black text-xs font-bold rounded-full shadow-md transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-100 line-clamp-2 font-medium max-w-xl">
          {currentShort.title}
        </p>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Music className="w-4 h-4 text-red-500 animate-spin" />
          <span>Original Audio - {currentShort.channel?.name}</span>
        </div>
      </div>

      {/* Navigation Arrows (Desktop) */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-3 z-20">
        <button
          onClick={handlePrev}
          className="w-12 h-12 rounded-full bg-[#272727]/85 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#3f3f3f] shadow-lg border border-[#303030]"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          className="w-12 h-12 rounded-full bg-[#272727]/85 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#3f3f3f] shadow-lg border border-[#303030]"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
