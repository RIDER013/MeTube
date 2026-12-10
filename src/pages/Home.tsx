import React from 'react';
import { useVideos } from '../context/VideoContext';
import { Video } from '../types';
import { CheckCircle2, MoreVertical } from 'lucide-react';

interface HomeProps {
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectVideo, onSelectChannel }) => {
  const { videos, activeCategory, setActiveCategory } = useVideos();

  const categories = ['All', 'Gaming', 'Coding', 'Automotive', 'Music', 'Live', 'Podcasts', 'Cooking', 'Technology'];

  const filteredVideos = videos.filter((v: Video) => {
    if (!v.is_short) {
      if (activeCategory === 'All') return true;
      return v.category.toLowerCase() === activeCategory.toLowerCase();
    }
    return false;
  });

  return (
    <div className="flex-1 p-4 lg:p-6 space-y-6 bg-[#0f0f0f]">
      {/* Category Chips Bar */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar">
        {categories.map((cat: string) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat || (cat === 'All' && activeCategory === 'All')
                ? 'bg-white text-black font-semibold'
                : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredVideos.map((video: Video) => (
          <div
            key={video.id}
            onClick={() => onSelectVideo(video)}
            className="group flex flex-col space-y-3 cursor-pointer"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden bg-[#272727]">
              <img
                src={video.thumbnail_url}
                alt={video.title}
                className="w-full h-full object-cover group-hover:rounded-none transition-all duration-200"
              />
              <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-black/80 text-white text-[11px] font-semibold rounded">
                {video.duration_formatted}
              </span>
            </div>

            <div className="flex gap-3 relative">
              <img
                src={video.channel?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
                alt={video.channel?.name || 'Channel'}
                className="w-9 h-9 rounded-full object-cover shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  if (video.channel_id) onSelectChannel(video.channel_id);
                }}
              />
              <div className="flex-1 min-w-0 pr-6">
                <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug group-hover:text-blue-400">
                  {video.title}
                </h3>
                <p
                  className="text-xs text-[#aaa] hover:text-white mt-1 flex items-center gap-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (video.channel_id) onSelectChannel(video.channel_id);
                  }}
                >
                  <span>{video.channel?.name || 'Creator'}</span>
                  {video.channel?.verified && <CheckCircle2 className="w-3 h-3 text-[#aaa] fill-[#aaa]/20" />}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[#aaa] mt-0.5 font-mono">
                  <span>{(video.views_count / 1000).toFixed(1)}K views</span>
                  <span>•</span>
                  <span>2 hours ago</span>
                </div>
              </div>

              {/* Three-dots options menu button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  alert(`Options for: ${video.title}`);
                }}
                className="absolute top-0 right-0 p-1 text-[#aaa] hover:text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-full hover:bg-[#272727]"
                title="Options"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
