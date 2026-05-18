import jsmediatags from 'jsmediatags';
import type { Track } from '../types';

// @ts-ignore
const JMT = jsmediatags.Reader || jsmediatags;

export async function getTrackMetadata(file: File): Promise<Partial<Track>> {
  return new Promise((resolve) => {
    new JMT(file).read({
      onSuccess: (tag: any) => {
        const { title, artist, album, picture } = tag.tags;
        let cover: string | undefined;

        if (picture) {
          const { data, format } = picture;
          let base64String = "";
          for (let i = 0; i < data.length; i++) {
            base64String += String.fromCharCode(data[i]);
          }
          cover = `data:${format};base64,${window.btoa(base64String)}`;
        }

        resolve({
          name: title || file.name.replace(/\.[^/.]+$/, ""),
          artist: artist || "Unknown Artist",
          album: album || "Unknown Album",
          cover,
        });
      },
      onError: () => {
        resolve({
          name: file.name.replace(/\.[^/.]+$/, ""),
          artist: "Unknown Artist",
          album: "Unknown Album",
        });
      }
    });
  });
}
