import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Channel } from '../types';
import { MyTubeService } from '../services/supabaseClient';

interface AuthContextType {
  currentUser: User;
  currentChannel?: Channel;
  appMode: 'viewer' | 'creator';
  toggleAppMode: () => void;
  setAppMode: (mode: 'viewer' | 'creator') => void;
  login: (email: string, username: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() => MyTubeService.getCurrentUser());
  const [currentChannel, setCurrentChannel] = useState<Channel | undefined>(() => {
    const user = MyTubeService.getCurrentUser();
    return user.channel_id ? MyTubeService.getChannelById(user.channel_id) : undefined;
  });
  const [appMode, setAppModeState] = useState<'viewer' | 'creator'>('viewer');

  useEffect(() => {
    MyTubeService.setCurrentUser(currentUser);
    if (currentUser.channel_id) {
      setCurrentChannel(MyTubeService.getChannelById(currentUser.channel_id));
    }
  }, [currentUser]);

  const toggleAppMode = () => {
    setAppModeState(prev => (prev === 'viewer' ? 'creator' : 'viewer'));
  };

  const setAppMode = (mode: 'viewer' | 'creator') => {
    setAppModeState(mode);
  };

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
      email: 'guest@ridertub.com',
      avatar_url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80',
      role: 'user',
      created_at: new Date().toISOString()
    };
    setCurrentUser(guestUser);
  };

  const updateUser = (updates: Partial<User>) => {
    setCurrentUser((prev: User) => ({ ...prev, ...updates }));
  };

  return (
    <AuthContext.Provider value={{ currentUser, currentChannel, appMode, toggleAppMode, setAppMode, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
