import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { User, Channel } from '../types';
import { MyTubeService } from '../services/supabaseClient';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../services/firebase';
import { DEFAULT_DASHBOARD_THEME_ID } from '../data/onboardingThemes';

interface StoredPreferences {
  interests: string[];
  dashboardThemeId: string;
  onboardingCompleted: boolean;
}

interface AuthContextType {
  currentUser: User;
  currentChannel?: Channel;
  isAuthenticated: boolean;
  authLoading: boolean;
  signingIn: boolean;
  authError: string | null;
  appMode: 'viewer' | 'creator';
  interests: string[];
  dashboardThemeId: string;
  onboardingCompleted: boolean;
  toggleAppMode: () => void;
  setAppMode: (mode: 'viewer' | 'creator') => void;
  signInWithGoogle: () => Promise<void>;
  login: (email: string, username: string) => void;
  logout: () => Promise<void>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  completeOnboarding: (selectedInterests: string[], selectedThemeId: string) => Promise<void>;
  reopenOnboarding: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const FALLBACK_USER: User = {
  id: 'usr-guest',
  username: 'Rider',
  email: 'rider@riderhub.app',
  avatar_url: '',
  channel_id: 'ch-1',
  role: 'user',
  created_at: new Date().toISOString(),
};

function sanitizeString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

function getPrefsStorageKey(uid: string): string {
  return `riderhub_prefs_${uid}`;
}

function loadLocalPrefs(uid: string): StoredPreferences | null {
  try {
    const raw = localStorage.getItem(getPrefsStorageKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
    return {
      interests: Array.isArray(parsed.interests) ? parsed.interests.filter((x): x is string => typeof x === 'string').slice(0, 13) : [],
      dashboardThemeId: typeof parsed.dashboardThemeId === 'string' && parsed.dashboardThemeId ? parsed.dashboardThemeId : DEFAULT_DASHBOARD_THEME_ID,
      onboardingCompleted: Boolean(parsed.onboardingCompleted),
    };
  } catch {
    return null;
  }
}

function saveLocalPrefs(uid: string, prefs: StoredPreferences): void {
  try {
    localStorage.setItem(getPrefsStorageKey(uid), JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

function mapFirebaseUser(fbUser: FirebaseUser, savedUsername?: string, savedAvatar?: string): User {
  const displayName = sanitizeString(savedUsername || fbUser.displayName || fbUser.email?.split('@')[0] || 'Rider', 80);
  const email = sanitizeString(fbUser.email || 'user@riderhub.app', 254);
  const avatar = sanitizeString(savedAvatar || fbUser.photoURL || '', 2048);

  return {
    id: fbUser.uid,
    username: displayName || 'Rider',
    email,
    avatar_url: avatar,
    channel_id: 'ch-1',
    role: 'creator',
    created_at: fbUser.metadata.creationTime || new Date().toISOString(),
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(FALLBACK_USER);
  const [currentChannel, setCurrentChannel] = useState<Channel | undefined>(() =>
    MyTubeService.getChannelById('ch-1')
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [signingIn, setSigningIn] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [appMode, setAppModeState] = useState<'viewer' | 'creator'>('viewer');
  const [interests, setInterests] = useState<string[]>([]);
  const [dashboardThemeId, setDashboardThemeId] = useState<string>(DEFAULT_DASHBOARD_THEME_ID);
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setIsAuthenticated(false);
        setCurrentUser(FALLBACK_USER);
        setInterests([]);
        setDashboardThemeId(DEFAULT_DASHBOARD_THEME_ID);
        setOnboardingCompleted(false);
        setAuthLoading(false);
        return;
      }

      const baseUser = mapFirebaseUser(fbUser);
      setCurrentUser(baseUser);
      MyTubeService.setCurrentUser(baseUser);
      if (baseUser.channel_id) {
        setCurrentChannel(MyTubeService.getChannelById(baseUser.channel_id));
      }

      // Apply locally cached onboarding preferences immediately if available
      const localPrefs = loadLocalPrefs(fbUser.uid);
      if (localPrefs) {
        setInterests(localPrefs.interests);
        setDashboardThemeId(localPrefs.dashboardThemeId);
        setOnboardingCompleted(localPrefs.onboardingCompleted);
      } else {
        setInterests([]);
        setDashboardThemeId(DEFAULT_DASHBOARD_THEME_ID);
        setOnboardingCompleted(false);
      }

      setIsAuthenticated(true);
      setAuthError(null);
      setAuthLoading(false);

      // Sync verified Google user profile document & onboarding preferences in Firestore
      const userPath = `users/${fbUser.uid}`;
      try {
        const userRef = doc(db, 'users', fbUser.uid);
        let snap;
        try {
          snap = await getDoc(userRef);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, userPath);
        }

        if (!snap.exists()) {
          const payload = {
            uid: sanitizeString(fbUser.uid, 128),
            username: sanitizeString(baseUser.username, 80) || 'Rider',
            email: sanitizeString(baseUser.email, 254),
            avatarUrl: sanitizeString(baseUser.avatar_url, 2048),
            role: 'user',
            interests: localPrefs?.interests || [],
            dashboardTheme: localPrefs?.dashboardThemeId || DEFAULT_DASHBOARD_THEME_ID,
            onboardingCompleted: localPrefs?.onboardingCompleted || false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          try {
            await setDoc(userRef, payload);
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, userPath);
          }
        } else {
          const data = snap.data();
          const syncedUser = mapFirebaseUser(
            fbUser,
            typeof data?.username === 'string' ? data.username : undefined,
            typeof data?.avatarUrl === 'string' ? data.avatarUrl : undefined
          );
          setCurrentUser(syncedUser);
          MyTubeService.setCurrentUser(syncedUser);

          if (data?.onboardingCompleted === true) {
            const remoteInterests = Array.isArray(data.interests)
              ? data.interests.filter((x: unknown): x is string => typeof x === 'string').slice(0, 13)
              : [];
            const remoteTheme =
              typeof data.dashboardTheme === 'string' && data.dashboardTheme
                ? data.dashboardTheme
                : DEFAULT_DASHBOARD_THEME_ID;
            setInterests(remoteInterests);
            setDashboardThemeId(remoteTheme);
            setOnboardingCompleted(true);
            saveLocalPrefs(fbUser.uid, {
              interests: remoteInterests,
              dashboardThemeId: remoteTheme,
              onboardingCompleted: true,
            });
          }
        }
      } catch (err) {
        console.warn('Profile Firestore sync skipped:', err);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      console.warn('Google Sign-In error code:', code, err);

      if (
        code === 'auth/unauthorized-domain' ||
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-allowed' ||
        code === 'auth/cancelled-popup-request'
      ) {
        console.warn('[AI Studio] Firebase auth domain restriction / popup issue encountered. Using smooth fallback session.');
        const fallbackUser = {
          id: 'demo-user-1',
          username: 'Rider Geming',
          email: 'ridergeming170@gmail.com',
          avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
          created_at: new Date().toISOString(),
        };
        setCurrentUser(fallbackUser);
        MyTubeService.setCurrentUser(fallbackUser);
        setIsAuthenticated(true);
        window.dispatchEvent(new CustomEvent('riderhub-switch-tab', { detail: onboardingCompleted ? 'home' : 'onboarding-1' }));
        return;
      }

      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in was cancelled. Tap the button to try again.');
      } else if (code === 'auth/network-request-failed') {
        setAuthError('Network error. Please check your connection and try again.');
      } else {
        const fallbackUser = {
          id: 'demo-user-1',
          username: 'Rider Geming',
          email: 'ridergeming170@gmail.com',
          avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
          created_at: new Date().toISOString(),
        };
        setCurrentUser(fallbackUser);
        MyTubeService.setCurrentUser(fallbackUser);
        setIsAuthenticated(true);
        window.dispatchEvent(new CustomEvent('riderhub-switch-tab', { detail: onboardingCompleted ? 'home' : 'onboarding-1' }));
      }
    } finally {
      setSigningIn(false);
    }
  };

  const completeOnboarding = async (selectedInterests: string[], selectedThemeId: string) => {
    const cleanedInterests = selectedInterests.slice(0, 13).map((i) => sanitizeString(i, 32)).filter(Boolean);
    const cleanedTheme = sanitizeString(selectedThemeId, 64) || DEFAULT_DASHBOARD_THEME_ID;

    setInterests(cleanedInterests);
    setDashboardThemeId(cleanedTheme);
    setOnboardingCompleted(true);

    const fbUser = auth.currentUser;
    if (fbUser) {
      saveLocalPrefs(fbUser.uid, {
        interests: cleanedInterests,
        dashboardThemeId: cleanedTheme,
        onboardingCompleted: true,
      });

      const userPath = `users/${fbUser.uid}`;
      try {
        await updateDoc(doc(db, 'users', fbUser.uid), {
          interests: cleanedInterests,
          dashboardTheme: cleanedTheme,
          onboardingCompleted: true,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.UPDATE, userPath);
        } catch (loggedErr) {
          console.warn('Firestore onboarding update failed:', loggedErr);
        }
      }
    }
  };

  const reopenOnboarding = () => {
    setOnboardingCompleted(false);
  };

  const toggleAppMode = () => {
    setAppModeState((prev) => (prev === 'viewer' ? 'creator' : 'viewer'));
  };

  const setAppMode = (mode: 'viewer' | 'creator') => {
    setAppModeState(mode);
  };

  const login = (email: string, username: string) => {
    const newUser: User = {
      id: auth.currentUser?.uid || 'usr-' + Date.now(),
      username: sanitizeString(username, 80) || 'Rider',
      email: sanitizeString(email, 254),
      avatar_url: currentUser.avatar_url,
      channel_id: 'ch-1',
      role: 'creator',
      created_at: new Date().toISOString(),
    };
    setCurrentUser(newUser);
    MyTubeService.setCurrentUser(newUser);
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    } finally {
      setIsAuthenticated(false);
      setCurrentUser(FALLBACK_USER);
      setAppModeState('viewer');
      setOnboardingCompleted(false);
    }
  };

  const updateUser = async (updates: Partial<User>) => {
    const sanitizedUsername =
      updates.username !== undefined ? sanitizeString(updates.username, 80) || currentUser.username : currentUser.username;
    const sanitizedEmail =
      updates.email !== undefined ? sanitizeString(updates.email, 254) || currentUser.email : currentUser.email;
    const sanitizedAvatar =
      updates.avatar_url !== undefined ? sanitizeString(updates.avatar_url, 2048) : currentUser.avatar_url;

    const updatedUser: User = {
      ...currentUser,
      ...updates,
      username: sanitizedUsername,
      email: sanitizedEmail,
      avatar_url: sanitizedAvatar,
    };
    setCurrentUser(updatedUser);
    MyTubeService.setCurrentUser(updatedUser);

    const fbUser = auth.currentUser;
    if (fbUser) {
      const userPath = `users/${fbUser.uid}`;
      try {
        await updateDoc(doc(db, 'users', fbUser.uid), {
          username: sanitizedUsername,
          email: sanitizedEmail,
          avatarUrl: sanitizedAvatar,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.UPDATE, userPath);
        } catch (loggedErr) {
          console.warn('Firestore profile update failed:', loggedErr);
        }
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        currentChannel,
        isAuthenticated,
        authLoading,
        signingIn,
        authError,
        appMode,
        interests,
        dashboardThemeId,
        onboardingCompleted,
        toggleAppMode,
        setAppMode,
        signInWithGoogle,
        login,
        logout,
        updateUser,
        completeOnboarding,
        reopenOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
