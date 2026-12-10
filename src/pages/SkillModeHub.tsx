import React from 'react';
import { useVideos } from '../context/VideoContext';
import { BookOpen, Trash2, Play } from 'lucide-react';
import { Video, LearningNote } from '../types';

interface SkillModeHubProps {
  onSelectVideo: (video: Video) => void;
}

export const SkillModeHub: React.FC<SkillModeHubProps> = ({ onSelectVideo }) => {
  const { learningNotes, deleteLearningNote, videos } = useVideos();

  return (
    <div className="flex-1 pb-32 px-4 lg:px-12 pt-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-red-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">RIDERTub Skill Mode (Learning Vault)</h1>
          <p className="text-xs text-purple-400">Review all your timestamped bookmarks and study notes across video masterclasses</p>
        </div>
      </div>

      <div className="space-y-4">
        {learningNotes.length === 0 ? (
          <div className="py-20 text-center text-slate-400 text-xs">
            No learning notes saved yet. Watch a masterclass and save timestamped notes in Skill Mode!
          </div>
        ) : (
          learningNotes.map((note: LearningNote) => {
            const video = videos.find((v: Video) => v.id === note.video_id);
            return (
              <div key={note.id} className="p-6 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-4">
                  <img src={note.video_thumbnail || video?.thumbnail_url} alt={note.video_title} className="w-36 aspect-video rounded-2xl object-cover" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white line-clamp-1">{note.video_title || video?.title}</h3>
                    <p className="text-xs text-purple-400 font-mono">
                      Timestamp: {Math.floor(note.timestamp_seconds / 60)}:{Math.floor(note.timestamp_seconds % 60).toString().padStart(2, '0')}
                    </p>
                    <p className="text-xs text-slate-300 font-medium bg-slate-950 p-3 rounded-2xl border border-slate-800 mt-2">
                      "{note.note_text}"
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {video && (
                    <button
                      onClick={() => onSelectVideo(video)}
                      className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl flex items-center gap-2 shadow-lg shadow-purple-600/20 transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Resume</span>
                    </button>
                  )}
                  <button
                    onClick={() => deleteLearningNote(note.id)}
                    className="p-2.5 bg-slate-800 hover:bg-red-600/20 text-slate-400 hover:text-red-400 rounded-2xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
