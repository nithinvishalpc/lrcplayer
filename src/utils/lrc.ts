export interface LyricLine {
  time: number;
  text: string;
}

export function parseLRC(lrcText: string): LyricLine[] {
  const lines = lrcText.split('\n');
  const lyrics: LyricLine[] = [];
  const timeRegex = /\[(\d+):(\d+\.\d+)\]/;

  for (const line of lines) {
    const match = timeRegex.exec(line);
    if (match) {
      const minutes = parseInt(match[1]);
      const seconds = parseFloat(match[2]);
      const time = minutes * 60 + seconds;
      const text = line.replace(timeRegex, '').trim();
      if (text) {
        lyrics.push({ time, text });
      }
    }
  }

  return lyrics.sort((a, b) => a.time - b.time);
}

export async function readLRC(fileHandle: FileSystemFileHandle): Promise<LyricLine[]> {
  const file = await fileHandle.getFile();
  const text = await file.text();
  return parseLRC(text);
}
