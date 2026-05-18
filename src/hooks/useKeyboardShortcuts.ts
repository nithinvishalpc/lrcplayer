import { useEffect } from 'react';
import { usePlayerStore } from '../store/usePlayerStore';

export function useKeyboardShortcuts() {
  const { 
    isPlaying, 
    setIsPlaying, 
    nextTrack, 
    previousTrack, 
    currentTime, 
    seek, 
    volume, 
    setVolume,
    showLyrics,
    setShowLyrics,
    shuffle,
    setShuffle,
    repeat,
    setRepeat
  } = usePlayerStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          setIsPlaying(!isPlaying);
          break;
        case 'ArrowRight':
          e.preventDefault();
          seek(currentTime + 5);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          seek(Math.max(0, currentTime - 5));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setVolume(Math.min(1, volume + 0.1));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setVolume(Math.max(0, volume - 0.1));
          break;
        case 'KeyN':
          nextTrack();
          break;
        case 'KeyP':
          previousTrack();
          break;
        case 'KeyL':
          setShowLyrics(!showLyrics);
          break;
        case 'KeyS':
          setShuffle(!shuffle);
          break;
        case 'KeyR':
          setRepeat(repeat === 'none' ? 'all' : repeat === 'all' ? 'one' : 'none');
          break;
        case 'KeyM':
          // Mute toggle
          if (volume > 0) {
            (window as any)._lastVolume = volume;
            setVolume(0);
          } else {
            setVolume((window as any)._lastVolume || 0.5);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, setIsPlaying, nextTrack, previousTrack, currentTime, seek, volume, setVolume, showLyrics, setShowLyrics, shuffle, setShuffle, repeat, setRepeat]);
}
