import type { Track } from '../types';

export const SUPPORTED_AUDIO_EXTENSIONS = ['.mp3', '.flac', '.wav', '.ogg', '.m4a', '.aac', '.opus'];

export async function scanDirectory(directoryHandle: FileSystemDirectoryHandle): Promise<Track[]> {
  const tracks: Map<string, Partial<Track>> = new Map();
  const lrcFiles: Map<string, FileSystemFileHandle> = new Map();

  for await (const entry of (directoryHandle as any).values()) {
    if (entry.kind === 'file') {
      const name = entry.name.toLowerCase();
      const baseName = entry.name.replace(/\.[^/.]+$/, "");
      
      if (SUPPORTED_AUDIO_EXTENSIONS.some(ext => name.endsWith(ext))) {
        tracks.set(baseName, {
          id: crypto.randomUUID(),
          name: entry.name,
          fileHandle: entry as FileSystemFileHandle,
        });
      } else if (name.endsWith('.lrc')) {
        lrcFiles.set(baseName, entry as FileSystemFileHandle);
      }
    }
  }

  // Link LRC files to tracks
  const finalTracks: Track[] = [];
  for (const [baseName, trackData] of tracks.entries()) {
    if (lrcFiles.has(baseName)) {
      trackData.lrcHandle = lrcFiles.get(baseName);
    }
    finalTracks.push(trackData as Track);
  }

  return finalTracks;
}

export async function getFileUrl(fileHandle: FileSystemFileHandle): Promise<string> {
  const file = await fileHandle.getFile();
  return URL.createObjectURL(file);
}
