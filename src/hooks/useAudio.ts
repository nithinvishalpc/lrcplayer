import { useEffect, useRef } from 'react';
import { usePlayerStore } from '../store/usePlayerStore';
import { getFileUrl } from '../utils/fileSystem';

export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { 
    currentTrack, 
    isPlaying, 
    volume, 
    setCurrentTime, 
    setDuration,
    nextTrack
  } = usePlayerStore();

  useEffect(() => {
    audioRef.current = new Audio();
    const audio = audioRef.current;

    // Provide the actual seek implementation to the store
    usePlayerStore.setState({
      seek: (time: number) => {
        if (audioRef.current) {
          audioRef.current.currentTime = time;
          setCurrentTime(time);
        }
      }
    });

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleDurationChange = () => setDuration(audio.duration);
    const handleEnded = () => nextTrack();

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;

    const loadTrack = async () => {
      const url = await getFileUrl(currentTrack.fileHandle);
      audioRef.current!.src = url;
      if (isPlaying) {
        audioRef.current!.play().catch(console.error);
      }
    };

    loadTrack();
  }, [currentTrack?.id]);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    if (isPlaying) {
      audioRef.current.play().catch(console.error);
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  return { seek };
}
