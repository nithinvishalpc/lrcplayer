import React from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Maximize2, 
  Mic2, 
  Shuffle, 
  Repeat, 
  Repeat1 
} from 'lucide-react';
import { usePlayerStore } from '../store/usePlayerStore';
import { formatTime } from '../utils/time';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PlayerBarProps {
  onSeek: (time: number) => void;
}

const PlayerBar: React.FC<PlayerBarProps> = ({ onSeek }) => {
  const { 
    currentTrack, 
    isPlaying, 
    setIsPlaying, 
    nextTrack, 
    previousTrack, 
    currentTime, 
    duration,
    volume,
    setVolume,
    showLyrics,
    setShowLyrics,
    shuffle,
    setShuffle,
    repeat,
    setRepeat
  } = usePlayerStore();

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleRepeatClick = () => {
    const nextRepeat = repeat === 'none' ? 'all' : repeat === 'all' ? 'one' : 'none';
    setRepeat(nextRepeat);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSeek(Number(e.target.value));
  };

  return (
    <div className="h-24 bg-[#121212] border-t border-[#282828] px-4 flex items-center justify-between">
      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/3">
        {currentTrack && (
          <>
            {currentTrack.cover ? (
              <img 
                src={currentTrack.cover} 
                alt={currentTrack.name}
                className="w-14 h-14 rounded shadow-lg object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded shadow-lg bg-theme-surface flex items-center justify-center text-xl font-bold text-theme-accent border border-white/10">
                {currentTrack.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold hover:underline cursor-pointer truncate">{currentTrack.name}</span>
              <span className="text-xs text-gray-400 hover:underline cursor-pointer truncate">{currentTrack.artist}</span>
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 w-1/3">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setShuffle(!shuffle)}
            className={cn(
              "transition-colors",
              shuffle ? "text-theme-accent" : "text-gray-400 hover:text-white"
            )}
          >
            <Shuffle size={18} />
          </button>
          <button onClick={previousTrack} className="text-gray-400 hover:text-white">
            <SkipBack fill="currentColor" />
          </button>
          <button 
            onClick={handlePlayPause}
            className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-black hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause fill="black" /> : <Play fill="black" className="ml-1" />}
          </button>
          <button onClick={nextTrack} className="text-gray-400 hover:text-white">
            <SkipForward fill="currentColor" />
          </button>
          <button 
            onClick={handleRepeatClick}
            className={cn(
              "transition-colors",
              repeat !== 'none' ? "text-theme-accent" : "text-gray-400 hover:text-white"
            )}
          >
            {repeat === 'one' ? <Repeat1 size={18} /> : <Repeat size={18} />}
          </button>
        </div>
        
        <div className="flex items-center gap-2 w-full max-w-md">
          <span className="text-[10px] text-gray-400 w-10 text-right">{formatTime(currentTime)}</span>
          <input 
            type="range"
            min={0}
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
            className="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white hover:accent-theme-accent"
          />
          <span className="text-[10px] text-gray-400 w-10">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Extras */}
      <div className="flex items-center justify-end gap-4 w-1/3">
        <button 
          onClick={() => setShowLyrics(!showLyrics)}
          className={cn(
            "p-2 rounded-full transition-colors",
            showLyrics ? "text-theme-accent bg-white/10" : "text-gray-400 hover:text-white"
          )}
        >
          <Mic2 size={18} />
        </button>
        <div className="flex items-center gap-2 w-32">
          <Volume2 size={18} className="text-gray-400" />
          <input 
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white hover:accent-theme-accent"
          />
        </div>
        <Maximize2 size={18} className="text-gray-400 hover:text-white cursor-pointer" />
      </div>
    </div>
  );
};

export default PlayerBar;
