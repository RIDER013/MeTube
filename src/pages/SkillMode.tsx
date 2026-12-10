import React from 'react';
import { useVideos } from '../context/VideoContext';
import { BookOpen, Trash2, Play } from 'lucide-react';
import { Video, LearningNote } from '../types';

interface SkillModeProps {
  onSelectVideo: (video: Video) => void;
}

export const SkillMode: React.FC<SkillModeProps> = ({ onSelectVideo }) => {
  const { learningNotes, deleteLearningNote, videos } = useVideos();

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-6">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white">Skill Mode: Saved Learning Notes</h1>
          <p className="text-xs text-slate-400">Review all your timestamped bookmarks and study notes across video lessons</p>
        </div>
      </div>

      <div className="space-y-4">
        {learningNotes.length === 0 ? (
          <div className="py-20 text-center text-slate-400 text-xs">
            No learning notes saved yet. Watch a video and save timestamped notes in Skill Mode!
          </div>
        ) : (
          learningNotes.map((note: LearningNote) => {
            const video = videos.find((v: Video) => v.id === note.video_id);
            return (
              <div key={note.id} className="p-5 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-4">
                  <img src={note.video_thumbnail || video?.thumbnail_url} alt={note.video_title} className="w-32 aspect-video rounded-xl object-cover" />
                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-1">{note.video_title || video?.title}</h3>
                    <p className="text-xs text-red-400 font-mono mt-0.5">
                      Timestamp: {Math.floor(note.timestamp_seconds / 60)}:{Math.floor(note.timestamp_seconds % 60).toString().padStart(2, '0')}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 font-medium bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      "{note.note_text}"
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {video && (
                    <button
                      onClick={() => onSelectVideo(video)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-red-600/20 transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Resume Lesson</span>
                    </button>
                  )}
                  <button
                    onClick={() => deleteLearningNote(note.id)}
                    className="p-2 bg-slate-800 hover:bg-red-600/20 text-slate-400 hover:text-red-400 rounded-xl transition-colors"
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
