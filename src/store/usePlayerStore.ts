import { create } from 'zustand';
import type { PlayerState } from '../types';
import { set as idbSet } from 'idb-keyval';

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  volume: 1,
  currentTime: 0,
  duration: 0,
  queue: [],
  directoryHandle: null,
  showLyrics: false,
  shuffle: false,
  repeat: 'none',

  setCurrentTrack: (track) => set({ currentTrack: track, currentTime: 0, isPlaying: !!track }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setVolume: (volume) => {
    set({ volume });
    idbSet('volume', volume);
  },
  setCurrentTime: (currentTime) => set({ currentTime }),
  setDuration: (duration) => set({ duration }),
  setQueue: (queue) => set({ queue }),
  setDirectoryHandle: (directoryHandle) => set({ directoryHandle }),
  setShowLyrics: (showLyrics) => set({ showLyrics }),
  setShuffle: (shuffle) => set({ shuffle }),
  setRepeat: (repeat) => set({ repeat }),
  seek: (time) => set({ currentTime: time }), // This will be overwritten by useAudio implementation

  nextTrack: () => {
    const { currentTrack, queue, shuffle, repeat } = get();
    if (!currentTrack || queue.length === 0) return;

    if (repeat === 'one') {
      set({ currentTime: 0, isPlaying: true });
      get().seek(0);
      return;
    }

    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    let nextIndex;

    if (shuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
      if (nextIndex === 0 && repeat === 'none') {
        set({ isPlaying: false });
        return;
      }
    }

    set({ currentTrack: queue[nextIndex], currentTime: 0, isPlaying: true });
  },

  previousTrack: () => {
    const { currentTrack, queue, currentTime, shuffle } = get();
    if (!currentTrack || queue.length === 0) return;
    
    if (currentTime > 3) {
      get().seek(0);
      return;
    }

    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    let prevIndex;

    if (shuffle) {
      prevIndex = Math.floor(Math.random() * queue.length);
    } else {
      prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    }

    set({ currentTrack: queue[prevIndex], currentTime: 0, isPlaying: true });
  },
}));
