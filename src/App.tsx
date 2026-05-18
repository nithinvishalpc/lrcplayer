import { useEffect } from 'react';
import { usePlayerStore } from './store/usePlayerStore';
import { useAudio } from './hooks/useAudio';
import { useMediaSession } from './hooks/useMediaSession';
import { useDynamicTheme } from './hooks/useDynamicTheme';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import Sidebar from './components/Sidebar';
import PlayerBar from './components/PlayerBar';
import TrackList from './components/TrackList';
import LyricsView from './components/LyricsView';
import { get as idbGet } from 'idb-keyval';

function App() {
  const { currentTrack, showLyrics, setVolume } = usePlayerStore();
  const { seek } = useAudio();
  useMediaSession();
  useDynamicTheme();
  useKeyboardShortcuts();

  useEffect(() => {
    idbGet('volume').then((savedVolume) => {
      if (typeof savedVolume === 'number') {
        setVolume(savedVolume);
      }
    });
  }, [setVolume]);

  return (
    <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto relative bg-gradient-to-b from-theme-accent/20 to-black/40">
          <div className="p-8 h-full">
            {showLyrics && currentTrack ? (
              <LyricsView />
            ) : (
              <TrackList />
            )}
          </div>
        </main>
      </div>
      <PlayerBar onSeek={seek} />
    </div>
  );
}

export default App;
