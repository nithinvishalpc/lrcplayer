import { useEffect, useState, useRef } from 'react';
import { usePlayerStore } from '../store/usePlayerStore';
import { readLRC } from '../utils/lrc';
import type { LyricLine } from '../utils/lrc';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const LyricsView = () => {
  const { currentTrack, currentTime, seek } = usePlayerStore();
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentTrack?.lrcHandle) {
      readLRC(currentTrack.lrcHandle).then(setLyrics);
    } else {
      setLyrics([]);
    }
  }, [currentTrack?.id]);

  useEffect(() => {
    const index = lyrics.findIndex((line, i) => {
      const nextLine = lyrics[i + 1];
      return currentTime >= line.time && (!nextLine || currentTime < nextLine.time);
    });
    setActiveIndex(index);
  }, [currentTime, lyrics]);

  useEffect(() => {
    if (activeIndex !== -1 && containerRef.current) {
      const activeElement = containerRef.current.children[activeIndex] as HTMLElement;
      if (activeElement) {
        const containerHeight = containerRef.current.offsetHeight;
        const elementOffset = activeElement.offsetTop;
        const elementHeight = activeElement.offsetHeight;
        
        containerRef.current.scrollTo({
          top: elementOffset - containerHeight / 2 + elementHeight / 2,
          behavior: 'smooth'
        });
      }
    }
  }, [activeIndex]);

  if (!currentTrack || lyrics.length === 0) return null;

  return (
    <div className="h-full w-full flex flex-col items-center pointer-events-auto relative">
      {/* Blurred Background Art */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            {currentTrack.cover && (
              <img
                src={currentTrack.cover}
                alt=""
                className="w-full h-full object-cover blur-[100px] scale-110 opacity-60"
              />
            )}
            <div className="absolute inset-0 bg-black/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div 
        ref={containerRef}
        className="w-full h-full overflow-y-auto no-scrollbar py-[40vh] px-8 flex flex-col gap-8 scroll-smooth z-10"
      >
        {lyrics.map((line, i) => (
          <motion.p
            key={i}
            onClick={() => seek(line.time)}
            initial={{ opacity: 0.3, scale: 0.95 }}
            animate={{ 
              opacity: activeIndex === i ? 1 : 0.3,
              scale: activeIndex === i ? 1 : 0.95,
              x: activeIndex === i ? 0 : 0
            }}
            transition={{ duration: 0.4 }}
            className={cn(
              "text-xl md:text-3xl font-medium cursor-pointer transition-all duration-300 origin-left text-left hover:text-white/80",
              activeIndex === i ? "text-white" : "text-gray-500 hover:text-gray-300"
            )}
          >
            {line.text}
          </motion.p>
        ))}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default LyricsView;
