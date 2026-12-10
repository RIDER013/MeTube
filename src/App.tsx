import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { VideoProvider } from './context/VideoContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { UploadModal } from './components/modals/UploadModal';
import { Home } from './pages/Home';
import { Shorts } from './pages/Shorts';
import { Watch } from './pages/Watch';
import { Explore } from './pages/Explore';
import { Search } from './pages/Search';
import { ChannelPage } from './pages/Channel';
import { CreatorStudio } from './pages/CreatorStudio';
import { Library } from './pages/Library';
import { History } from './pages/History';
import { WatchLater } from './pages/WatchLater';
import { Settings } from './pages/Settings';
import { Admin } from './pages/Admin';
import { Video } from './types';
import { MOCK_VIDEOS } from './data/mockData';

function MainApp() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedVideo, setSelectedVideo] = useState<Video>(MOCK_VIDEOS[0]);
  const [selectedChannelId, setSelectedChannelId] = useState<string>('ch-1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const handleSelectVideo = (video: Video) => {
    setSelectedVideo(video);
    setCurrentTab('watch');
  };

  const handleSelectChannel = (channelId: string) => {
    setSelectedChannelId(channelId);
    setCurrentTab('channel');
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white flex flex-col selection:bg-red-600 selection:text-white">
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenUpload={() => setIsUploadOpen(true)}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex flex-1 relative">
        <Sidebar
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          isOpen={isSidebarOpen}
        />

        <main className="flex-1 flex flex-col min-w-0">
          {currentTab === 'home' && (
            <Home
              onSelectVideo={handleSelectVideo}
              onSelectChannel={handleSelectChannel}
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
            <CreatorStudio onOpenUpload={() => setIsUploadOpen(true)} />
          )}
          {currentTab === 'library' && (
            <Library
              onSelectVideo={handleSelectVideo}
              setCurrentTab={setCurrentTab}
            />
          )}
          {currentTab === 'history' && (
            <History onSelectVideo={handleSelectVideo} />
          )}
          {currentTab === 'watch-later' && (
            <WatchLater onSelectVideo={handleSelectVideo} />
          )}
          {currentTab === 'settings' && <Settings />}
          {currentTab === 'admin' && <Admin />}
        </main>
      </div>

      {isUploadOpen && (
        <UploadModal onClose={() => setIsUploadOpen(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <VideoProvider>
        <MainApp />
      </VideoProvider>
    </AuthProvider>
  );
}
