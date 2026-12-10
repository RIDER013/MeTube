import React, { useState } from 'react';
import { X, Upload, CheckCircle2, Film, Flame } from 'lucide-react';
import { useVideos } from '../../context/VideoContext';
import { useAuth } from '../../context/AuthContext';
import { Video } from '../../types';

interface UploadModalProps {
  onClose: () => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ onClose }) => {
  const { uploadVideo } = useVideos();
  const { currentChannel } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Technology');
  const [tagsInput, setTagsInput] = useState('');
  const [isShort, setIsShort] = useState(false);
  const [thumbnailUrl, setThumbnailUrl] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80');
  const [videoUrl, setVideoUrl] = useState('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');
  const [visibility, setVisibility] = useState<'public' | 'unlisted' | 'private'>('public');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setVideoUrl(objectUrl);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setUploading(true);
    setProgress(20);

    const interval = setInterval(() => {
      setProgress((prev: number) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setSuccess(true);

          const newVideo: Video = {
            id: 'vid-' + Date.now(),
            channel_id: currentChannel?.id || 'ch-1',
            channel: currentChannel || {
              id: 'ch-1',
              user_id: 'usr-me',
              name: 'AlexCreator',
              handle: '@alex',
              description: '',
              banner_url: '',
              avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
              subscribers_count: 1200,
              verified: false,
              created_at: new Date().toISOString()
            },
            title,
            description,
            video_url: videoUrl,
            thumbnail_url: thumbnailUrl,
            duration: isShort ? 45 : 360,
            duration_formatted: isShort ? '00:45' : '06:00',
            views_count: 1,
            likes_count: 0,
            dislikes_count: 0,
            category,
            tags: tagsInput.split(',').map((t: string) => t.trim()).filter(Boolean),
            visibility,
            is_short: isShort,
            chapters: [
              { id: 'c-1', title: 'Introduction', start_seconds: 0 },
              { id: 'c-2', title: 'Main Demonstration', start_seconds: 120 }
            ],
            created_at: new Date().toISOString()
          };

          uploadVideo(newVideo);
          setTimeout(() => {
            onClose();
          }, 1200);

          return 100;
        }
        return prev + 25;
      });
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-500 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Upload Video to MyTube</h2>
              <p className="text-xs text-slate-400">Publish long-form videos or vertical Shorts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">Video Published Successfully!</h3>
            <p className="text-xs text-slate-400 mt-1">Your video is now live on MyTube.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto custom-scrollbar">
            {/* Type selector */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setIsShort(false)}
                className={`flex items-center justify-center gap-2.5 p-3.5 rounded-2xl border text-xs font-semibold transition-all ${
                  !isShort ? 'bg-red-600/20 border-red-500 text-red-400' : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <Film className="w-4 h-4" />
                <span>Standard Video</span>
              </button>
              <button
                type="button"
                onClick={() => setIsShort(true)}
                className={`flex items-center justify-center gap-2.5 p-3.5 rounded-2xl border text-xs font-semibold transition-all ${
                  isShort ? 'bg-red-600/20 border-red-500 text-red-400' : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <Flame className="w-4 h-4" />
                <span>Vertical Short</span>
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Video File *</label>
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="w-full text-xs text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-500 cursor-pointer bg-slate-950 border border-slate-800 rounded-xl p-2"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Video Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Give your video a catchy title..."
                className="w-full h-11 px-4 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Tell viewers about your video..."
                className="w-full p-4 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full h-11 px-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-red-500"
                >
                  <option value="Technology">Technology</option>
                  <option value="Automotive">Automotive</option>
                  <option value="Coding">Coding</option>
                  <option value="Cooking">Cooking</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Music">Music</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Visibility</label>
                <select
                  value={visibility}
                  onChange={e => setVisibility(e.target.value as any)}
                  className="w-full h-11 px-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-red-500"
                >
                  <option value="public">Public</option>
                  <option value="unlisted">Unlisted</option>
                  <option value="private">Private</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tags (comma separated)</label>
              <input
                type="text"
                value={tagsInput}
                onChange={e => setTagsInput(e.target.value)}
                placeholder="react, typescript, tutorial"
                className="w-full h-11 px-4 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Thumbnail Image URL</label>
              <input
                type="text"
                value={thumbnailUrl}
                onChange={e => setThumbnailUrl(e.target.value)}
                className="w-full h-11 px-4 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-red-500"
              />
            </div>

            {uploading && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Uploading & Processing video...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-lg shadow-red-600/30 transition-all disabled:opacity-50"
              >
                {uploading ? 'Publishing...' : 'Publish Video'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
