import { createClient } from '@supabase/supabase-js';
import { User, Channel, Video, Comment, NotificationItem, WatchRoom, LearningNote } from '../types';
import { MOCK_CHANNELS, MOCK_VIDEOS, MOCK_COMMENTS, MOCK_NOTIFICATIONS, MOCK_ROOMS } from '../data/mockData';

// Supabase configuration (optional - falls back to localStorage store)
const SUPABASE_URL = (import.meta as any).env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = SUPABASE_URL && SUPABASE_ANON_KEY 
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) 
  : null;

// LocalStorage helpers for fully robust standalone operation
const STORAGE_KEYS = {
  USER: 'mytube_current_user',
  CHANNELS: 'mytube_channels',
  VIDEOS: 'mytube_videos',
  COMMENTS: 'mytube_comments',
  NOTIFICATIONS: 'mytube_notifications',
  ROOMS: 'mytube_rooms',
  NOTES: 'mytube_learning_notes',
  PLAYLISTS: 'mytube_playlists',
  HISTORY: 'mytube_history',
  SUBSCRIPTIONS: 'mytube_subscriptions',
  LIKED_VIDEOS: 'mytube_liked_videos'
};

export const getStoredData = <T>(key: string, initialData: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialData;
  } catch {
    return initialData;
  }
};

export const setStoredData = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
};

// Initialize default mock data into localStorage if empty
export const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.VIDEOS)) {
    setStoredData(STORAGE_KEYS.VIDEOS, MOCK_VIDEOS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CHANNELS)) {
    setStoredData(STORAGE_KEYS.CHANNELS, MOCK_CHANNELS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.COMMENTS)) {
    setStoredData(STORAGE_KEYS.COMMENTS, MOCK_COMMENTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    setStoredData(STORAGE_KEYS.NOTIFICATIONS, MOCK_NOTIFICATIONS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ROOMS)) {
    setStoredData(STORAGE_KEYS.ROOMS, MOCK_ROOMS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.USER)) {
    const defaultUser: User = {
      id: 'usr-me',
      username: 'AlexCreator',
      email: 'alex@mytube.com',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      channel_id: 'ch-1',
      role: 'creator',
      created_at: new Date().toISOString()
    };
    setStoredData(STORAGE_KEYS.USER, defaultUser);
  }
};

// Service API layer
export const MyTubeService = {
  getCurrentUser: (): User => {
    initializeStorage();
    return getStoredData<User>(STORAGE_KEYS.USER, {
      id: 'usr-me',
      username: 'AlexCreator',
      email: 'alex@mytube.com',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      channel_id: 'ch-1',
      role: 'creator',
      created_at: new Date().toISOString()
    });
  },

  setCurrentUser: (user: User) => {
    setStoredData(STORAGE_KEYS.USER, user);
  },

  getVideos: (): Video[] => {
    initializeStorage();
    return getStoredData<Video[]>(STORAGE_KEYS.VIDEOS, MOCK_VIDEOS);
  },

  saveVideo: (video: Video) => {
    const videos = MyTubeService.getVideos();
    const updated = [video, ...videos];
    setStoredData(STORAGE_KEYS.VIDEOS, updated);
  },

  getChannels: (): Channel[] => {
    initializeStorage();
    return getStoredData<Channel[]>(STORAGE_KEYS.CHANNELS, MOCK_CHANNELS);
  },

  getChannelById: (id: string): Channel | undefined => {
    const channels = MyTubeService.getChannels();
    return channels.find(c => c.id === id);
  },

  getComments: (videoId: string): Comment[] => {
    initializeStorage();
    const comments = getStoredData<Comment[]>(STORAGE_KEYS.COMMENTS, MOCK_COMMENTS);
    return comments.filter(c => c.video_id === videoId);
  },

  addComment: (comment: Comment) => {
    const comments = getStoredData<Comment[]>(STORAGE_KEYS.COMMENTS, MOCK_COMMENTS);
    setStoredData(STORAGE_KEYS.COMMENTS, [comment, ...comments]);
  },

  getNotifications: (): NotificationItem[] => {
    initializeStorage();
    return getStoredData<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, MOCK_NOTIFICATIONS);
  },

  markNotificationRead: (id: string) => {
    const notifs = MyTubeService.getNotifications();
    const updated = notifs.map(n => n.id === id ? { ...n, read: true } : n);
    setStoredData(STORAGE_KEYS.NOTIFICATIONS, updated);
  },

  getWatchRooms: (): WatchRoom[] => {
    initializeStorage();
    return getStoredData<WatchRoom[]>(STORAGE_KEYS.ROOMS, MOCK_ROOMS);
  },

  createWatchRoom: (room: WatchRoom) => {
    const rooms = MyTubeService.getWatchRooms();
    setStoredData(STORAGE_KEYS.ROOMS, [room, ...rooms]);
  },

  getLearningNotes: (userId: string): LearningNote[] => {
    initializeStorage();
    const notes = getStoredData<LearningNote[]>(STORAGE_KEYS.NOTES, []);
    return notes.filter(n => n.user_id === userId);
  },

  saveLearningNote: (note: LearningNote) => {
    const notes = getStoredData<LearningNote[]>(STORAGE_KEYS.NOTES, []);
    setStoredData(STORAGE_KEYS.NOTES, [note, ...notes]);
  },

  deleteLearningNote: (id: string) => {
    const notes = getStoredData<LearningNote[]>(STORAGE_KEYS.NOTES, []);
    setStoredData(STORAGE_KEYS.NOTES, notes.filter(n => n.id !== id));
  }
};

// Backward compatibility alias
export const MeTubeService = MyTubeService;
