import React from 'react';
import { MOCK_CHANNELS } from '../../data/mockData';
import { Channel } from '../../types';

interface CreatorPulseBarProps {
  onSelectChannel: (channelId: string) => void;
  onOpenLive: (channel: Channel) => void;
}

export const CreatorPulseBar: React.FC<CreatorPulseBarProps> = ({ onSelectChannel, onOpenLive }) => {
  return (
    <div className="w-full bg-[#070709]/90 backdrop-blur-xl border-b border-slate-800/60 py-3 px-4 lg:px-12 overflow-x-auto custom-scrollbar">
      <div className="flex items-center gap-5 max-w-7xl mx-auto">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-purple-400 shrink-0">
          Creator Pulse
        </span>
        <div className="flex items-center gap-5">
          {MOCK_CHANNELS.map((channel, index) => {
            const isLive = index % 2 === 0; // Simulate live status
            return (
              <div
                key={channel.id}
                onClick={() => isLive ? onOpenLive(channel) : onSelectChannel(channel.id)}
                className="flex flex-col items-center gap-1.5 cursor-pointer group shrink-0"
              >
                <div className="relative">
                  {/* Animated Pink-Purple Glowing Ring */}
                  <div className={`absolute -inset-1 rounded-full blur-sm opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse ${
                    isLive ? 'bg-gradient-to-r from-red-600 via-pink-500 to-purple-600' : 'bg-gradient-to-r from-purple-500 to-blue-500'
                  }`} />
                  <img
                    src={channel.avatar_url}
                    alt={channel.name}
                    className="relative w-14 h-14 rounded-full object-cover border-2 border-slate-950 group-hover:scale-105 transition-transform"
                  />
                  {isLive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.2 bg-red-600 text-white text-[9px] font-black rounded-full uppercase tracking-wider shadow-md animate-bounce">
                      LIVE
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white truncate max-w-[72px]">
                  {channel.name.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
