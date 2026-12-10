import React, { createContext, useContext, useState, useEffect } from 'react';
import { Video, Comment, NotificationItem, WatchRoom, LearningNote } from '../types';
import { MeTubeService } from '../services/supabaseClient';

interface VideoContextType {
  videos: Video[];
  shorts: Video[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  uploadVideo: (video: Video) => void;
  addComment: (videoId: string, content: string, timestampSeconds?: number) => void;
  getComments: (videoId: string) => Comment[];
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  watchRooms: WatchRoom[];
  createWatchRoom: (room: WatchRoom) => void;
  learningNotes: LearningNote[];
  saveLearningNote: (note: LearningNote) => void;
  deleteLearningNote: (id: string) => void;
  likeVideo: (videoId: string) => void;
}

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export const VideoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [videos, setVideos] = useState<Video[]>(() => MeTubeService.getVideos());
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => MeTubeService.getNotifications());
  const [watchRooms, setWatchRooms] = useState<WatchRoom[]>(() => MeTubeService.getWatchRooms());
  const [learningNotes, setLearningNotes] = useState<LearningNote[]>(() => MeTubeService.getLearningNotes('usr-me'));

  const uploadVideo = (video: Video) => {
    MeTubeService.saveVideo(video);
    setVideos(MeTubeService.getVideos());
  };

  const addComment = (videoId: string, content: string, timestampSeconds?: number) => {
    const user = MeTubeService.getCurrentUser();
    const newComment: Comment = {
      id: 'com-' + Date.now(),
      video_id: videoId,
      user_id: user.id,
      user,
      content,
      timestamp_seconds: timestampSeconds,
      likes_count: 0,
      created_at: new Date().toISOString()
    };
    MeTubeService.addComment(newComment);
    // Trigger re-render by updating state
    setVideos([...videos]);
  };

  const getComments = (videoId: string): Comment[] => {
    return MeTubeService.getComments(videoId);
  };

  const markNotificationRead = (id: string) => {
    MeTubeService.markNotificationRead(id);
    setNotifications(MeTubeService.getNotifications());
  };

  const createWatchRoom = (room: WatchRoom) => {
    MeTubeService.createWatchRoom(room);
    setWatchRooms(MeTubeService.getWatchRooms());
  };

  const saveLearningNote = (note: LearningNote) => {
    MeTubeService.saveLearningNote(note);
    setLearningNotes(MeTubeService.getLearningNotes('usr-me'));
  };

  const deleteLearningNote = (id: string) => {
    MeTubeService.deleteLearningNote(id);
    setLearningNotes(MeTubeService.getLearningNotes('usr-me'));
  };

  const likeVideo = (videoId: string) => {
    const updated = videos.map(v => v.id === videoId ? { ...v, likes_count: v.likes_count + 1 } : v);
    setVideos(updated);
    localStorage.setItem('metube_videos', JSON.stringify(updated));
  };

  const shorts = videos.filter(v => v.is_short);

  return (
    <VideoContext.Provider value={{
      videos,
      shorts,
      activeCategory,
      setActiveCategory,
      searchQuery,
      setSearchQuery,
      uploadVideo,
      addComment,
      getComments,
      notifications,
      markNotificationRead,
      watchRooms,
      createWatchRoom,
      learningNotes,
      saveLearningNote,
      deleteLearningNote,
      likeVideo
    }}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideos = () => {
  const context = useContext(VideoContext);
  if (!context) throw new Error('useVideos must be used within a VideoProvider');
  return context;
};
