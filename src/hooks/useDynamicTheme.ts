import { useEffect } from 'react';
import { FastAverageColor } from 'fast-average-color';
import { usePlayerStore } from '../store/usePlayerStore';

const fac = new FastAverageColor();

export function useDynamicTheme() {
  const { currentTrack } = usePlayerStore();

  useEffect(() => {
    if (!currentTrack?.cover) {
      // Reset to default
      document.documentElement.style.setProperty('--color-accent', '29 185 84');
      return;
    }

    const img = new Image();
    img.src = currentTrack.cover;
    img.crossOrigin = "anonymous";

    img.onload = async () => {
      try {
        const color = await fac.getColorAsync(img);
        const [r, g, b] = color.value;
        document.documentElement.style.setProperty('--color-accent', `${r} ${g} ${b}`);
      } catch (e) {
        console.error("Failed to extract color", e);
      }
    };
  }, [currentTrack?.cover]);
}
