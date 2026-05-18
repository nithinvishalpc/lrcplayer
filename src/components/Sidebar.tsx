import React from 'react';
import { Music, FolderOpen } from 'lucide-react';
import { usePlayerStore } from '../store/usePlayerStore';
import { scanDirectory } from '../utils/fileSystem';
import { getTrackMetadata } from '../utils/metadata';
import { set, get } from 'idb-keyval';

const Sidebar = () => {
  const { setQueue, setDirectoryHandle, directoryHandle } = usePlayerStore();

  const handleOpenFolder = async () => {
    try {
      const handle = await window.showDirectoryPicker();
      setDirectoryHandle(handle);
      await set('directoryHandle', handle);
      
      const tracks = await scanDirectory(handle);
      
      // Load initial metadata for tracks
      const tracksWithMetadata = await Promise.all(tracks.map(async (track) => {
        const file = await track.fileHandle.getFile();
        const metadata = await getTrackMetadata(file);
        return { ...track, ...metadata };
      }));

      setQueue(tracksWithMetadata);
    } catch (err) {
      console.error("Failed to open folder", err);
    }
  };

  // Restore folder handle on load
  React.useEffect(() => {
    const restore = async () => {
      const savedHandle = await get('directoryHandle');
      if (savedHandle) {
        // Request permission
        if (await savedHandle.queryPermission() === 'granted' || await savedHandle.requestPermission() === 'granted') {
          setDirectoryHandle(savedHandle);
          const tracks = await scanDirectory(savedHandle);
          const tracksWithMetadata = await Promise.all(tracks.map(async (track) => {
            const file = await track.fileHandle.getFile();
            const metadata = await getTrackMetadata(file);
            return { ...track, ...metadata };
          }));
          setQueue(tracksWithMetadata);
        }
      }
    };
    restore();
  }, []);

  return (
    <div className="w-64 bg-black p-6 flex flex-col gap-8">
      <div className="flex items-center gap-2 text-theme-accent">
        <Music size={32} />
        <span className="text-xl font-bold text-white">LRC Player</span>
      </div>

      <nav className="flex flex-col gap-4">
        <button 
          onClick={handleOpenFolder}
          className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group"
        >
          <FolderOpen className="group-hover:text-theme-accent" />
          <span className="font-semibold">Open Folder</span>
        </button>
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-800 text-xs text-gray-500">
        {directoryHandle && (
          <div className="truncate">
            Library: {directoryHandle.name}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
