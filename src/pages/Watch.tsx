import React, { useState } from 'react';
import { Video } from '../types';
import { useVideos } from '../context/VideoContext';
import { Play, Pause, Volume2, Maximize, ThumbsUp, ThumbsDown, Share2, Scissors, Download, Bookmark, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

interface WatchProps {
  video: Video;
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const Watch: React.FC<WatchProps> = ({ video, onSelectVideo, onSelectChannel }) => {
  const { videos, addComment, getComments, likeVideo } = useVideos();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [commentInput, setCommentInput] = useState('');
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  const comments = getComments(video.id);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(video.id, commentInput, Math.floor(currentTime));
    setCommentInput('');
  };

  return (
    <div className="flex-1 p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#0f0f0f]">
      {/* Left Column: Player, Metadata, Comments */}
      <div className="lg:col-span-2 space-y-4">
        {/* Video Player */}
        <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl group flex items-center justify-center">
          <img
            src={video.thumbnail_url}
            alt={video.title}
            className={`w-full h-full object-cover transition-opacity ${isPlaying ? 'opacity-95' : 'opacity-80'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Center Play Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
          </button>

          {/* Bottom Toolbar */}
          <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col gap-2 bg-gradient-to-t from-black/90 to-transparent">
            <input
              type="range"
              min={0}
              max={video.duration}
              value={currentTime}
              onChange={(e) => setCurrentTime(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer h-1 rounded-full bg-white/30"
            />
            <div className="flex items-center justify-between text-xs text-white">
              <div className="flex items-center gap-3">
                <button onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <Volume2 className="w-4 h-4" />
                <span>
                  {Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')} / {video.duration_formatted}
                </span>
              </div>
              <Maximize className="w-4 h-4 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Video Title */}
        <h1 className="text-lg lg:text-xl font-bold text-white tracking-tight">
          {video.title}
        </h1>

        {/* Channel Row & Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
          <div className="flex items-center gap-3">
            <img
              src={video.channel?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
              alt={video.channel?.name}
              className="w-10 h-10 rounded-full object-cover cursor-pointer"
              onClick={() => video.channel_id && onSelectChannel(video.channel_id)}
            />
            <div>
              <h3
                className="text-sm font-semibold text-white cursor-pointer hover:text-blue-400 flex items-center gap-1"
                onClick={() => video.channel_id && onSelectChannel(video.channel_id)}
              >
                <span>{video.channel?.name}</span>
                {video.channel?.verified && <CheckCircle2 className="w-3.5 h-3.5 text-[#aaa] fill-[#aaa]/20" />}
              </h3>
              <p className="text-[11px] text-[#aaa]">{(video.channel?.subscribers_count || 0).toLocaleString()} subscribers</p>
            </div>
            <button className="ml-4 px-4 py-2 bg-white hover:bg-[#e2e2e2] text-black text-xs font-semibold rounded-full transition-colors shadow-sm">
              Subscribe
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center bg-[#272727] rounded-full overflow-hidden">
              <button
                onClick={() => likeVideo(video.id)}
                className="flex items-center gap-2 px-3.5 py-2 hover:bg-[#3f3f3f] text-xs font-semibold text-white transition-colors border-r border-[#3f3f3f]"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{video.likes_count}</span>
              </button>
              <button className="px-3 py-2 hover:bg-[#3f3f3f] text-white transition-colors">
                <ThumbsDown className="w-4 h-4" />
              </button>
            </div>

            <button className="flex items-center gap-2 px-3.5 py-2 bg-[#272727] hover:bg-[#3f3f3f] text-xs font-semibold text-white rounded-full transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>

            <button className="flex items-center gap-2 px-3.5 py-2 bg-[#272727] hover:bg-[#3f3f3f] text-xs font-semibold text-white rounded-full transition-colors">
              <Scissors className="w-4 h-4" />
              <span className="hidden sm:inline">Clip</span>
            </button>

            <button className="flex items-center gap-2 px-3.5 py-2 bg-[#272727] hover:bg-[#3f3f3f] text-xs font-semibold text-white rounded-full transition-colors">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Download</span>
            </button>

            <button className="flex items-center gap-2 px-3.5 py-2 bg-[#272727] hover:bg-[#3f3f3f] text-xs font-semibold text-white rounded-full transition-colors">
              <Bookmark className="w-4 h-4" />
              <span className="hidden sm:inline">Save</span>
            </button>
          </div>
        </div>

        {/* Description Box with Accordion */}
        <div 
          onClick={() => setIsDescExpanded(!isDescExpanded)}
          className="bg-[#272727] hover:bg-[#2f2f2f] transition-colors rounded-xl p-3.5 space-y-2 text-xs text-white cursor-pointer"
        >
          <div className="flex items-center gap-3 font-semibold text-[#aaa]">
            <span>{(video.views_count).toLocaleString()} views</span>
            <span>2 hours ago</span>
          </div>
          <p className={`leading-relaxed text-white ${isDescExpanded ? 'whitespace-pre-line' : 'line-clamp-2'}`}>
            {video.description}
          </p>
          <div className="flex items-center gap-1 text-xs font-bold text-white pt-1">
            <span>{isDescExpanded ? 'Show less' : '...more'}</span>
            {isDescExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </div>
        </div>

        {/* Comments Section */}
        <div className="space-y-4 pt-4">
          <h3 className="text-base font-bold text-white flex items-center gap-4">
            <span>{comments.length} Comments</span>
          </h3>

          <form onSubmit={handleCommentSubmit} className="flex gap-3">
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-transparent border-b border-[#3f3f3f] focus:border-white text-xs text-white pb-1 placeholder-[#aaa] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#3f3f3f] hover:bg-[#525252] text-white text-xs font-semibold rounded-full transition-colors"
            >
              Comment
            </button>
          </form>

          <div className="space-y-4 pt-2">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <img
                  src={comment.user?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
                  alt={comment.user?.username}
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">{comment.user?.username || 'Viewer'}</span>
                    <span className="text-[10px] text-[#aaa]">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-[#f1f1f1]">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Related Videos Sidebar */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white">Related videos</h3>
        <div className="space-y-3">
          {videos.filter(v => v.id !== video.id && !v.is_short).map((rel) => (
            <div
              key={rel.id}
              onClick={() => onSelectVideo(rel)}
              className="flex gap-2 cursor-pointer group"
            >
              <div className="relative w-40 aspect-video rounded-xl overflow-hidden bg-[#272727] shrink-0">
                <img src={rel.thumbnail_url} alt={rel.title} className="w-full h-full object-cover" />
                <span className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/80 text-white text-[10px] font-semibold rounded">
                  {rel.duration_formatted}
                </span>
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <h4 className="text-xs font-semibold text-white line-clamp-2 leading-snug group-hover:text-blue-400">
                  {rel.title}
                </h4>
                <p className="text-[11px] text-[#aaa]">{rel.channel?.name}</p>
                <p className="text-[11px] text-[#aaa]">{(rel.views_count / 1000).toFixed(1)}k views</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
