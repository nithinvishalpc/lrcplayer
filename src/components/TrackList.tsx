import { Play, Clock3 } from 'lucide-react';
import { usePlayerStore } from '../store/usePlayerStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TrackList = () => {
  const { queue, currentTrack, setCurrentTrack, isPlaying } = usePlayerStore();

  if (queue.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400 gap-4">
        <div className="p-8 bg-[#181818] rounded-full">
          <Play size={48} />
        </div>
        <h2 className="text-2xl font-bold text-white">Select a folder to start listening</h2>
        <p>Your local music and lyrics will appear here.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center px-4 py-2 border-b border-white/10 text-gray-400 text-sm font-semibold uppercase tracking-wider">
        <div className="w-8 text-center">#</div>
        <div className="flex-1 ml-4">Title</div>
        <div className="w-1/4 hidden md:block">Album</div>
        <div className="w-12 flex justify-end">
          <Clock3 size={16} />
        </div>
      </div>

      <div className="flex flex-col">
        {queue.map((track, index) => {
          const isSelected = currentTrack?.id === track.id;
          return (
            <div 
              key={track.id}
              onClick={() => setCurrentTrack(track)}
              className={cn(
                "group flex items-center px-4 py-2 rounded-md hover:bg-white/10 transition-colors cursor-pointer",
                isSelected && "bg-white/5"
              )}
            >
              <div className="w-8 flex items-center justify-center">
                {isSelected && isPlaying ? (
                  <div className="flex items-end gap-[2px] h-4 w-4">
                    <div className="w-1 bg-theme-accent animate-[music-bar_0.6s_ease-in-out_infinite]" style={{ height: '60%' }} />
                    <div className="w-1 bg-theme-accent animate-[music-bar_0.8s_ease-in-out_infinite]" style={{ height: '100%' }} />
                    <div className="w-1 bg-theme-accent animate-[music-bar_0.5s_ease-in-out_infinite]" style={{ height: '40%' }} />
                  </div>
                ) : (
                  <span className={cn("text-gray-400 group-hover:hidden", isSelected && "text-theme-accent")}>
                    {index + 1}
                  </span>
                )}
                <Play 
                  size={16} 
                  className={cn(
                    "hidden group-hover:block fill-white", 
                    isSelected && "text-theme-accent fill-theme-accent"
                  )} 
                />
              </div>

              <div className="flex-1 ml-4 flex items-center gap-4 min-w-0">
                {track.cover ? (
                  <img 
                    src={track.cover} 
                    className="w-10 h-10 rounded shadow object-cover flex-shrink-0" 
                    alt="" 
                  />
                ) : (
                  <div className="w-10 h-10 rounded shadow bg-theme-surface flex items-center justify-center text-sm font-bold text-theme-accent border border-white/10 flex-shrink-0">
                    {track.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="flex flex-col min-w-0">
                  <span className={cn("text-white font-medium truncate", isSelected && "text-theme-accent")}>
                    {track.name}
                  </span>
                  <span className="text-sm text-gray-400 group-hover:text-white transition-colors truncate">
                    {track.artist}
                  </span>
                </div>
              </div>

              <div className="w-1/4 hidden md:block text-sm text-gray-400 group-hover:text-white transition-colors">
                {track.album}
              </div>

              <div className="w-12 flex justify-end text-sm text-gray-400">
                --:--
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackList;
