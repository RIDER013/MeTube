import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Channel } from '../types';
import { MeTubeService } from '../services/supabaseClient';

interface AuthContextType {
  currentUser: User;
  currentChannel?: Channel;
  login: (email: string, username: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() => MeTubeService.getCurrentUser());
  const [currentChannel, setCurrentChannel] = useState<Channel | undefined>(() => {
    const user = MeTubeService.getCurrentUser();
    return user.channel_id ? MeTubeService.getChannelById(user.channel_id) : undefined;
  });

  useEffect(() => {
    MeTubeService.setCurrentUser(currentUser);
    if (currentUser.channel_id) {
      setCurrentChannel(MeTubeService.getChannelById(currentUser.channel_id));
    }
  }, [currentUser]);

  const login = (email: string, username: string) => {
    const newUser: User = {
      id: 'usr-' + Date.now(),
      username,
      email,
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      channel_id: 'ch-1',
      role: 'creator',
      created_at: new Date().toISOString()
    };
    setCurrentUser(newUser);
  };

  const logout = () => {
    const guestUser: User = {
      id: 'usr-guest',
      username: 'Guest Viewer',
      email: 'guest@metube.com',
      avatar_url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80',
      role: 'user',
      created_at: new Date().toISOString()
    };
    setCurrentUser(guestUser);
  };

  const updateUser = (updates: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <AuthContext.Provider value={{ currentUser, currentChannel, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
