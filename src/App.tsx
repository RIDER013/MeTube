import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { VideoProvider } from './context/VideoContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { MobileNav } from './components/common/MobileNav';
import { UploadModal } from './components/modals/UploadModal';
import { DemoBubble } from './components/common/DemoBubble';
import { Login } from './pages/Login';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { Shorts } from './pages/Shorts';
import { Watch } from './pages/Watch';
import { Explore } from './pages/Explore';
import { Search } from './pages/Search';
import { ChannelPage } from './pages/Channel';
import { CreatorStudio } from './pages/CreatorStudio';
import { Library } from './pages/Library';
import { Saved } from './pages/Saved';
import { ChatbotPage } from './pages/ChatbotPage';
import { History } from './pages/History';
import { WatchLater } from './pages/WatchLater';
import { Settings } from './pages/Settings';
import { Admin } from './pages/Admin';
import { SkillMode } from './pages/SkillMode';
import { Video } from './types';
import { MOCK_VIDEOS } from './data/mockData';
import { getDashboardThemeById } from './data/onboardingThemes';

function GlobalAppContent() {
  const { isAuthenticated, authLoading, onboardingCompleted, dashboardThemeId, reopenOnboarding } = useAuth();
  const [currentTab, setCurrentTab] = useState<string>('login-page');
  const [selectedVideo, setSelectedVideo] = useState<Video>(MOCK_VIDEOS[0]);
  const [selectedChannelId, setSelectedChannelId] = useState<string>('ch-1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 768);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [showFloatingSwitchMenu, setShowFloatingSwitchMenu] = useState(false);
  const isSkillMode = currentTab === 'skill-mode';

  const [sessionStartTime] = useState<number>(() => Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [ruGlowing, setRuGlowing] = useState<boolean>(false);
  const [ruTimePopupVisible, setRuTimePopupVisible] = useState<boolean>(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - sessionStartTime) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [sessionStartTime]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setRuTimePopupVisible(false);
    }, 5000);
    return () => clearTimeout(timeout);
  }, []);

  const triggerRu = () => {
    setRuGlowing(true);
    setRuTimePopupVisible(true);
    setTimeout(() => {
      setRuGlowing(false);
      setRuTimePopupVisible(false);
    }, 5000);
  };

  const formatElapsed = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    if (mins === 0) return `${s}s`;
    return `${mins}m ${s}s`;
  };

  const activeTheme = getDashboardThemeById(dashboardThemeId);

  useEffect(() => {
    const rootEl = document.documentElement;
    rootEl.style.setProperty('--rh-bg', activeTheme.bg);
    rootEl.style.setProperty('--rh-surface', activeTheme.surface);
    rootEl.style.setProperty('--rh-surface-2', activeTheme.surfaceElevated);
    rootEl.style.setProperty('--rh-border', activeTheme.border);
    rootEl.style.setProperty('--rh-accent', activeTheme.accent);
    rootEl.style.setProperty('--rh-accent-soft', activeTheme.accentSoft);
    rootEl.style.setProperty('--rh-accent-text', activeTheme.accentText);
    rootEl.style.setProperty('--rh-text', activeTheme.text);
    rootEl.style.setProperty('--rh-muted', activeTheme.muted);
    rootEl.style.setProperty('--rh-hero-glow', activeTheme.heroGlow);
  }, [activeTheme]);

  useEffect(() => {
    const handleSwitchTab = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setCurrentTab(customEvent.detail);
      }
    };
    window.addEventListener('riderhub-switch-tab', handleSwitchTab as EventListener);
    return () => window.removeEventListener('riderhub-switch-tab', handleSwitchTab as EventListener);
  }, []);

  const handleSelectVideo = (video: Video) => {
    setSelectedVideo(video);
    setCurrentTab('watch');
  };

  const handleSelectChannel = (channelId: string) => {
    setSelectedChannelId(channelId);
    setCurrentTab('channel');
  };

  const themeVars = {
    '--rh-bg': activeTheme.bg,
    '--rh-surface': activeTheme.surface,
    '--rh-surface-2': activeTheme.surfaceElevated,
    '--rh-border': activeTheme.border,
    '--rh-accent': activeTheme.accent,
    '--rh-accent-soft': activeTheme.accentSoft,
    '--rh-accent-text': activeTheme.accentText,
    '--rh-text': activeTheme.text,
    '--rh-muted': activeTheme.muted,
    '--rh-hero-glow': activeTheme.heroGlow,
  } as React.CSSProperties;

  const renderScreen = () => {
    if (authLoading) {
      return (
        <div className="min-h-screen bg-[#fff6f4] text-[#2b1818] flex flex-col items-center justify-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#261117] via-[#3f1420] to-[#c92a49] rounded-2xl shadow-[0_10px_24px_rgba(224,67,98,0.28)]">
            <span className="font-black italic text-white text-xl tracking-tighter">R</span>
          </div>
          <div className="w-6 h-6 border-2 border-[#e04362]/30 border-t-[#e04362] rounded-full animate-spin" />
        </div>
      );
    }

    if (currentTab === 'login-page') {
      return <Login />;
    }
    if (currentTab === 'onboarding-1' || currentTab === 'onboarding-2') {
      return <Onboarding />;
    }

    return (
      <>
        {currentTab !== 'library' && currentTab !== 'saved' && currentTab !== 'chat' && (
          <Header
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            onOpenUpload={() => setIsUploadOpen(true)}
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          />
        )}

        {/* Floating Centered Mode Switcher Pill Just Below Header */}
        {currentTab !== 'login-page' && currentTab !== 'onboarding-1' && currentTab !== 'onboarding-2' && (
<div className="hidden translate-x-1/2 z-[9999] select-none">
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowFloatingSwitchMenu(!showFloatingSwitchMenu)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg transition-all cursor-pointer flex items-center gap-2 ${
                  isSkillMode ? 'bg-sky-400' : 'bg-emerald-500'
                }`}
              >
                <span>{isSkillMode ? 'Skills' : 'Timepass'}</span>
                <span className="text-[10px]">▼</span>
              </button>

              {showFloatingSwitchMenu && (
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-36 bg-[#1a1418] border border-white/20 rounded-xl shadow-2xl p-1 z-[9999] space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentTab('home');
                      setShowFloatingSwitchMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-2 transition-colors cursor-pointer ${
                      !isSkillMode ? 'bg-emerald-500/40 text-emerald-200' : 'hover:bg-white/10'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Timepass</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentTab('skill-mode');
                      setShowFloatingSwitchMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-2 transition-colors cursor-pointer ${
                      isSkillMode ? 'bg-sky-400/40 text-sky-200' : 'hover:bg-white/10'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    <span>Skills</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-1 relative">
          <Sidebar
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            onTriggerRu={triggerRu}
            ruGlowing={ruGlowing}
            ruTimePopupVisible={ruTimePopupVisible}
            elapsedTimeStr={formatElapsed(elapsedSeconds)}
          />

          <main className="flex-1 flex flex-col min-w-0">
            {currentTab === 'home' && (
              <Home
                onSelectVideo={handleSelectVideo}
                onSelectChannel={handleSelectChannel}
                setCurrentTab={setCurrentTab}
              />
            )}
            {currentTab === 'shorts' && <Shorts />}
            {currentTab === 'watch' && (
              <Watch
                video={selectedVideo}
                onSelectVideo={handleSelectVideo}
                onSelectChannel={handleSelectChannel}
              />
            )}
            {currentTab === 'explore' && (
              <Explore
                onSelectVideo={handleSelectVideo}
                onSelectChannel={handleSelectChannel}
              />
            )}
            {currentTab === 'search' && (
              <Search
                onSelectVideo={handleSelectVideo}
                onSelectChannel={handleSelectChannel}
              />
            )}
            {currentTab === 'channel' && (
              <ChannelPage
                channelId={selectedChannelId}
                onSelectVideo={handleSelectVideo}
              />
            )}
            {currentTab === 'studio' && (
              <CreatorStudio onOpenUpload={() => setIsUploadOpen(true)} setCurrentTab={setCurrentTab} />
            )}
            {currentTab === 'library' && (
              <Library
                onSelectVideo={handleSelectVideo}
                setCurrentTab={setCurrentTab}
              />
            )}
            {currentTab === 'saved' && (
              <Saved setCurrentTab={setCurrentTab} />
            )}
            {currentTab === 'chat' && (
              <ChatbotPage setCurrentTab={setCurrentTab} />
            )}
            {currentTab === 'history' && (
              <History onSelectVideo={handleSelectVideo} />
            )}
            {currentTab === 'watch-later' && (
              <WatchLater onSelectVideo={handleSelectVideo} />
            )}
            {currentTab === 'settings' && <Settings />}
            {currentTab === 'admin' && <Admin />}
            {currentTab === 'skill-mode' && <SkillMode onSelectVideo={handleSelectVideo} />}
          </main>
        </div>

        {currentTab !== 'studio' && currentTab !== 'library' && currentTab !== 'saved' && currentTab !== 'chat' && (
          <MobileNav
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            onTriggerRu={triggerRu}
            ruGlowing={ruGlowing}
            ruTimePopupVisible={ruTimePopupVisible}
            elapsedTimeStr={formatElapsed(elapsedSeconds)}
          />
        )}

        {isUploadOpen && (
          <UploadModal onClose={() => setIsUploadOpen(false)} />
        )}
      </>
    );
  };

  return (
    <div
      style={themeVars}
      className="min-h-screen bg-[var(--rh-bg)] text-[var(--rh-text)] flex flex-col pb-14 md:pb-0 transition-colors duration-300 relative"
    >
      {renderScreen()}

      <DemoBubble
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onReopenOnboarding={reopenOnboarding}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <VideoProvider>
          <GlobalAppContent />
        </VideoProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
