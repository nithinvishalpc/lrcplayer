export interface Track {
  id: string;
  name: string;
  artist?: string;
  album?: string;
  duration?: number;
  fileHandle: FileSystemFileHandle;
  lrcHandle?: FileSystemFileHandle;
  cover?: string;
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  queue: Track[];
  directoryHandle: FileSystemDirectoryHandle | null;
  showLyrics: boolean;
  shuffle: boolean;
  repeat: 'none' | 'one' | 'all';
  
  // Actions
  setCurrentTrack: (track: Track | null) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setQueue: (queue: Track[]) => void;
  setDirectoryHandle: (handle: FileSystemDirectoryHandle | null) => void;
  setShowLyrics: (show: boolean) => void;
  setShuffle: (shuffle: boolean) => void;
  setRepeat: (repeat: 'none' | 'one' | 'all') => void;
  nextTrack: () => void;
  previousTrack: () => void;
  seek: (time: number) => void;
}
