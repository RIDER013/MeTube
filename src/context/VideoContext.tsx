import React, { createContext, useContext, useState } from 'react';
import { Video, Comment, NotificationItem, WatchRoom, LearningNote } from '../types';
import { MyTubeService } from '../services/supabaseClient';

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
  const [videos, setVideos] = useState<Video[]>(() => MyTubeService.getVideos());
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => MyTubeService.getNotifications());
  const [watchRooms, setWatchRooms] = useState<WatchRoom[]>(() => MyTubeService.getWatchRooms());
  const [learningNotes, setLearningNotes] = useState<LearningNote[]>(() => MyTubeService.getLearningNotes('usr-me'));

  const uploadVideo = (video: Video) => {
    MyTubeService.saveVideo(video);
    setVideos(MyTubeService.getVideos());
  };

  const addComment = (videoId: string, content: string, timestampSeconds?: number) => {
    const user = MyTubeService.getCurrentUser();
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
    MyTubeService.addComment(newComment);
    setVideos([...videos]);
  };

  const getComments = (videoId: string): Comment[] => {
    return MyTubeService.getComments(videoId);
  };

  const markNotificationRead = (id: string) => {
    MyTubeService.markNotificationRead(id);
    setNotifications(MyTubeService.getNotifications());
  };

  const createWatchRoom = (room: WatchRoom) => {
    MyTubeService.createWatchRoom(room);
    setWatchRooms(MyTubeService.getWatchRooms());
  };

  const saveLearningNote = (note: LearningNote) => {
    MyTubeService.saveLearningNote(note);
    setLearningNotes(MyTubeService.getLearningNotes('usr-me'));
  };

  const deleteLearningNote = (id: string) => {
    MyTubeService.deleteLearningNote(id);
    setLearningNotes(MyTubeService.getLearningNotes('usr-me'));
  };

  const likeVideo = (videoId: string) => {
    const updated = videos.map((v: Video) => v.id === videoId ? { ...v, likes_count: v.likes_count + 1 } : v);
    setVideos(updated);
    localStorage.setItem('mytube_videos', JSON.stringify(updated));
  };

  const shorts = videos.filter((v: Video) => v.is_short);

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
