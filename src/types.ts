export interface User {
  id: string;
  username: string;
  email: string;
  avatar_url: string;
  channel_id?: string;
  role?: 'user' | 'creator' | 'admin';
  created_at: string;
}

export interface Channel {
  id: string;
  user_id: string;
  name: string;
  handle: string;
  description: string;
  banner_url: string;
  avatar_url: string;
  subscribers_count: number;
  verified: boolean;
  created_at: string;
}

export interface Chapter {
  id: string;
  title: string;
  start_seconds: number;
}

export interface Video {
  id: string;
  channel_id: string;
  channel?: Channel;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  duration: number; // in seconds
  duration_formatted: string;
  views_count: number;
  likes_count: number;
  dislikes_count: number;
  category: string;
  tags: string[];
  visibility: 'public' | 'unlisted' | 'private';
  is_short?: boolean;
  chapters?: Chapter[];
  created_at: string;
}

export interface Comment {
  id: string;
  video_id: string;
  user_id: string;
  user?: User;
  content: string;
  timestamp_seconds?: number; // for Video Time Chat
  likes_count: number;
  created_at: string;
  replies?: Comment[];
}

export interface LearningNote {
  id: string;
  video_id: string;
  user_id: string;
  video_title?: string;
  video_thumbnail?: string;
  timestamp_seconds: number;
  note_text: string;
  created_at: string;
}

export interface WatchRoom {
  id: string;
  code: string;
  title: string;
  host_id: string;
  host_name: string;
  video_id: string;
  video?: Video;
  current_time: number;
  is_playing: boolean;
  participants: { id: string; name: string; avatar: string }[];
  messages: { id: string; user_name: string; text: string; time: string }[];
  created_at: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'subscription' | 'comment' | 'like' | 'video' | 'admin';
  link_id?: string;
  read: boolean;
  created_at: string;
}

export interface Playlist {
  id: string;
  user_id: string;
  title: string;
  description: string;
  is_private: boolean;
  video_ids: string[];
  created_at: string;
}

export interface WatchHistoryItem {
  id: string;
  user_id: string;
  video_id: string;
  video?: Video;
  progress_seconds: number;
  watched_at: string;
}
