import React, { useState } from 'react';
import { Video } from '../types';
import { useVideos } from '../context/VideoContext';
import { Play, Pause, Volume2, Maximize, ThumbsUp, ThumbsDown, Share2, Bookmark, Clock, CheckCircle2, MessageSquare, Send, BookOpen, ListPlus } from 'lucide-react';

interface WatchProps {
  video: Video;
  onSelectVideo: (video: Video) => void;
  onSelectChannel: (channelId: string) => void;
}

export const Watch: React.FC<WatchProps> = ({ video, onSelectVideo, onSelectChannel }) => {
  const { videos, addComment, getComments, likeVideo, saveLearningNote } = useVideos();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [commentInput, setCommentInput] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [showNoteSuccess, setShowNoteSuccess] = useState(false);

  const comments = getComments(video.id);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(video.id, commentInput, Math.floor(currentTime));
    setCommentInput('');
  };

  const handleSaveNote = () => {
    if (!noteInput.trim()) return;
    saveLearningNote({
      id: 'note-' + Date.now(),
      video_id: video.id,
      user_id: 'usr-me',
      video_title: video.title,
      video_thumbnail: video.thumbnail_url,
      timestamp_seconds: Math.floor(currentTime),
      note_text: noteInput,
      created_at: new Date().toISOString()
    });
    setNoteInput('');
    setShowNoteSuccess(true);
    setTimeout(() => setShowNoteSuccess(false), 2000);
  };

  return (
    <div className="flex-1 p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column: Player, Metadata, Comments & Skill Mode Notes */}
      <div className="lg:col-span-2 space-y-6">
        {/* Video Player */}
        <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group flex items-center justify-center">
          <img
            src={video.thumbnail_url}
            alt={video.title}
            className={`w-full h-full object-cover transition-opacity ${isPlaying ? 'opacity-90' : 'opacity-70'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

          {/* Center Play Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl shadow-red-600/40 hover:scale-110 transition-transform"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
          </button>

          {/* Bottom Player Toolbar */}
          <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-2 bg-gradient-to-t from-black/90 to-transparent">
            {/* Seek Bar */}
            <input
              type="range"
              min={0}
              max={video.duration}
              value={currentTime}
              onChange={(e) => setCurrentTime(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer h-1.5 rounded-full bg-slate-700"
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

        {/* Video Title & Channel Info */}
        <div className="space-y-4">
          <h1 className="text-xl lg:text-2xl font-extrabold text-white tracking-tight">
            {video.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <img
                src={video.channel?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
                alt={video.channel?.name}
                className="w-12 h-12 rounded-full object-cover border border-slate-800 cursor-pointer"
                onClick={() => video.channel_id && onSelectChannel(video.channel_id)}
              />
              <div>
                <h3
                  className="text-sm font-bold text-white cursor-pointer hover:text-red-400 flex items-center gap-1.5"
                  onClick={() => video.channel_id && onSelectChannel(video.channel_id)}
                >
                  <span>{video.channel?.name}</span>
                  {video.channel?.verified && <CheckCircle2 className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />}
                </h3>
                <p className="text-xs text-slate-400">{(video.channel?.subscribers_count || 0).toLocaleString()} subscribers</p>
              </div>
              <button className="ml-2 px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-full shadow-lg shadow-red-600/20 transition-all">
                Subscribe
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-full overflow-hidden">
                <button
                  onClick={() => likeVideo(video.id)}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition-colors border-r border-slate-800"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{video.likes_count}</span>
                </button>
                <button className="px-3 py-2 hover:bg-slate-800 text-slate-200 transition-colors">
                  <ThumbsDown className="w-4 h-4" />
                </button>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-semibold text-slate-200 rounded-full transition-colors">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-semibold text-slate-200 rounded-full transition-colors">
                <ListPlus className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </div>

          {/* Description & Chapters */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
              <span>{(video.views_count).toLocaleString()} views</span>
              <span aria-hidden="true">·</span>
              <span>Published {new Date(video.created_at).toLocaleDateString()}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
              {video.description}
            </p>

            {/* Chapters list */}
            {video.chapters && video.chapters.length > 0 && (
              <div className="pt-3 border-t border-slate-800">
                <h4 className="text-xs font-bold text-white mb-2">Video Chapters</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {video.chapters.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => setCurrentTime(ch.start_seconds)}
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-red-500/50 text-xs text-slate-200 transition-all text-left group"
                    >
                      <span className="truncate group-hover:text-red-400">{ch.title}</span>
                      <span className="text-red-500 font-mono text-[11px] shrink-0 ml-2">
                        {Math.floor(ch.start_seconds / 60)}:{Math.floor(ch.start_seconds % 60).toString().padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Skill Mode: Learning Notes Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-red-500" />
              <span>Skill Mode: Learning Notes & Bookmarks</span>
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">
              Timestamp: {Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Take a timestamped learning note for this lesson..."
              className="flex-1 h-10 px-4 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
            <button
              onClick={handleSaveNote}
              className="px-5 h-10 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl transition-colors shadow-lg shadow-red-600/20"
            >
              Save Note
            </button>
          </div>
          {showNoteSuccess && (
            <p className="text-xs text-emerald-400 font-medium">Note saved successfully to Skill Mode library!</p>
          )}
        </div>

        {/* Comments & Video Time Chat */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-red-500" />
            <span>Comments & Time Chat ({comments.length})</span>
          </h3>

          <form onSubmit={handleCommentSubmit} className="flex gap-3">
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Add a timestamped comment..."
              className="flex-1 h-11 px-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
            <button
              type="submit"
              className="px-6 h-11 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl transition-colors shadow-lg shadow-red-600/20 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Comment</span>
            </button>
          </form>

          <div className="space-y-3 pt-2">
            {comments.map((comment) => (
              <div key={comment.id} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex gap-3">
                <img
                  src={comment.user?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'}
                  alt={comment.user?.username}
                  className="w-10 h-10 rounded-full object-cover border border-slate-800 shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{comment.user?.username || 'Viewer'}</span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </span>
                    {comment.timestamp_seconds !== undefined && (
                      <button
                        onClick={() => setCurrentTime(comment.timestamp_seconds!)}
                        className="px-2 py-0.5 bg-red-600/20 text-red-400 text-[10px] font-mono rounded-md hover:bg-red-600/30 transition-colors"
                      >
                        {Math.floor(comment.timestamp_seconds / 60)}:{Math.floor(comment.timestamp_seconds % 60).toString().padStart(2, '0')}
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 mt-1">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Related Videos */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white">Related Videos</h3>
        <div className="space-y-4">
          {videos.filter(v => v.id !== video.id && !v.is_short).map((rel) => (
            <div
              key={rel.id}
              onClick={() => onSelectVideo(rel)}
              className="flex gap-3 cursor-pointer group p-2 rounded-2xl hover:bg-slate-900 transition-colors"
            >
              <div className="relative w-40 aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800 shrink-0">
                <img src={rel.thumbnail_url} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-white text-[9px] font-bold rounded">
                  {rel.duration_formatted}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold text-white line-clamp-2 group-hover:text-red-400 transition-colors leading-snug">
                  {rel.title}
                </h4>
                <p className="text-[11px] text-slate-400 mt-1">{rel.channel?.name}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{(rel.views_count / 1000).toFixed(1)}k views</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
