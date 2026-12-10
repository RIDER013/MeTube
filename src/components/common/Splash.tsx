import React from 'react';
import { Play, Sparkles } from 'lucide-react';

interface SplashProps {
  onEnter: () => void;
}

export const Splash: React.FC<SplashProps> = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070709] overflow-hidden px-4">
      {/* Background Cinematic Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-red-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-6 max-w-lg">
        {/* Animated Logo Icon */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-purple-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-tilt" />
          <div className="relative w-24 h-24 rounded-3xl bg-slate-950 border border-slate-800 flex items-center justify-center shadow-2xl">
            <Play className="w-12 h-12 text-red-500 fill-red-500 ml-1 animate-pulse" />
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-red-400 bg-clip-text text-transparent">
            RIDERTub
          </h1>
          <p className="text-sm sm:text-base text-purple-400 font-medium tracking-wide flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Watch Beyond Limits.</span>
          </p>
        </div>

        <p className="text-xs text-slate-400 max-w-md leading-relaxed">
          Step into an immersive futuristic video universe featuring synchronized watch spaces, skill mode notes, and cinematic creator streams.
        </p>

        {/* Enter Universe Button */}
        <button
          onClick={onEnter}
          className="mt-4 px-8 py-4 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white font-bold text-sm rounded-2xl shadow-xl shadow-red-600/30 hover:scale-105 transition-all duration-300 flex items-center gap-3"
        >
          <span>Enter Universe</span>
          <Play className="w-4 h-4 fill-white" />
        </button>
      </div>
    </div>
  );
};
