import { create } from 'zustand';

export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId?: string;
  album: string;
  albumId?: string;
  duration: number; // seconds
  coverUrl: string;
  audioUrl: string;
  mood?: string;
  language?: string;
}

interface PlayerState {
  // Current track
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number; // 0-100
  currentTime: number; // seconds
  volume: number; // 0-100
  isMuted: boolean;
  
  // Queue
  queue: Track[];
  queueIndex: number;
  
  // Modes
  shuffle: boolean;
  repeat: 'off' | 'all' | 'one';
  
  // UI state
  isFullScreenPlayer: boolean;
  
  // Actions
  setTrack: (track: Track) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seek: (progress: number) => void;
  setCurrentTime: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  setQueue: (tracks: Track[], startIndex?: number) => void;
  addToQueue: (track: Track) => void;
  setIsFullScreenPlayer: (show: boolean) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  progress: 0,
  currentTime: 0,
  volume: 70,
  isMuted: false,
  queue: [],
  queueIndex: -1,
  shuffle: false,
  repeat: 'off',
  isFullScreenPlayer: false,

  setTrack: (track) => set({ currentTrack: track, isPlaying: true, progress: 0, currentTime: 0 }),
  
  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  
  next: () => {
    const { queue, queueIndex, shuffle, repeat } = get();
    if (queue.length === 0) return;
    
    let nextIndex: number;
    if (shuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (queueIndex < queue.length - 1) {
      nextIndex = queueIndex + 1;
    } else if (repeat === 'all') {
      nextIndex = 0;
    } else {
      return;
    }
    
    set({
      queueIndex: nextIndex,
      currentTrack: queue[nextIndex],
      isPlaying: true,
      progress: 0,
      currentTime: 0,
    });
  },
  
  previous: () => {
    const { queue, queueIndex, currentTime } = get();
    if (queue.length === 0) return;
    
    // If more than 3 seconds in, restart current track
    if (currentTime > 3) {
      set({ progress: 0, currentTime: 0 });
      return;
    }
    
    const prevIndex = queueIndex > 0 ? queueIndex - 1 : queue.length - 1;
    set({
      queueIndex: prevIndex,
      currentTrack: queue[prevIndex],
      isPlaying: true,
      progress: 0,
      currentTime: 0,
    });
  },
  
  seek: (progress) => set({ progress }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setVolume: (volume) => set({ volume, isMuted: volume === 0 }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),
  toggleRepeat: () => set((state) => ({
    repeat: state.repeat === 'off' ? 'all' : state.repeat === 'all' ? 'one' : 'off',
  })),
  
  setQueue: (tracks, startIndex = 0) => set({
    queue: tracks,
    queueIndex: startIndex,
    currentTrack: tracks[startIndex],
    isPlaying: true,
    progress: 0,
    currentTime: 0,
  }),
  
  addToQueue: (track) => set((state) => ({ queue: [...state.queue, track] })),
  setIsFullScreenPlayer: (show) => set({ isFullScreenPlayer: show }),
}));
