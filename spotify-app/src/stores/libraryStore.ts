import { create } from 'zustand';
import { Track } from './playerStore';

export interface Playlist {
    id: string;
    name: string;
    description?: string;
    coverUrl?: string;
    tracks: Track[];
    createdAt: string;
    mood?: string;
    emoji?: string;
    aiSuggestedName?: string;
}

interface LibraryState {
    playlists: Playlist[];
    likedSongs: Track[];
    recentlyPlayed: Track[];

    // Playlist actions
    createPlaylist: (name: string, description?: string) => Playlist;
    deletePlaylist: (id: string) => void;
    renamePlaylist: (id: string, name: string) => void;
    addTrackToPlaylist: (playlistId: string, track: Track) => void;
    removeTrackFromPlaylist: (playlistId: string, trackId: string) => void;
    updatePlaylistCover: (id: string, coverUrl: string) => void;
    updatePlaylistMood: (id: string, mood: string, emoji: string) => void;

    // Liked songs
    toggleLike: (track: Track) => void;
    isLiked: (trackId: string) => boolean;

    // Recently played
    addToRecentlyPlayed: (track: Track) => void;
}

export const useLibraryStore = create<LibraryState>((set, get) => ({
    playlists: [
        {
            id: 'liked-songs',
            name: 'Liked Songs',
            description: 'Your liked songs',
            coverUrl: '',
            tracks: [],
            createdAt: new Date().toISOString(),
            emoji: '💜',
        },
    ],
    likedSongs: [],
    recentlyPlayed: [],

    createPlaylist: (name, description) => {
        const newPlaylist: Playlist = {
            id: `playlist-${Date.now()}`,
            name,
            description,
            tracks: [],
            createdAt: new Date().toISOString(),
        };
        set((state) => ({ playlists: [...state.playlists, newPlaylist] }));
        return newPlaylist;
    },

    deletePlaylist: (id) =>
        set((state) => ({
            playlists: state.playlists.filter((p) => p.id !== id),
        })),

    renamePlaylist: (id, name) =>
        set((state) => ({
            playlists: state.playlists.map((p) => (p.id === id ? { ...p, name } : p)),
        })),

    addTrackToPlaylist: (playlistId, track) =>
        set((state) => ({
            playlists: state.playlists.map((p) =>
                p.id === playlistId && !p.tracks.find((t) => t.id === track.id)
                    ? { ...p, tracks: [...p.tracks, track] }
                    : p
            ),
        })),

    removeTrackFromPlaylist: (playlistId, trackId) =>
        set((state) => ({
            playlists: state.playlists.map((p) =>
                p.id === playlistId
                    ? { ...p, tracks: p.tracks.filter((t) => t.id !== trackId) }
                    : p
            ),
        })),

    updatePlaylistCover: (id, coverUrl) =>
        set((state) => ({
            playlists: state.playlists.map((p) => (p.id === id ? { ...p, coverUrl } : p)),
        })),

    updatePlaylistMood: (id, mood, emoji) =>
        set((state) => ({
            playlists: state.playlists.map((p) => (p.id === id ? { ...p, mood, emoji } : p)),
        })),

    toggleLike: (track) =>
        set((state) => {
            const isCurrentlyLiked = state.likedSongs.some((t) => t.id === track.id);
            return {
                likedSongs: isCurrentlyLiked
                    ? state.likedSongs.filter((t) => t.id !== track.id)
                    : [...state.likedSongs, track],
            };
        }),

    isLiked: (trackId) => get().likedSongs.some((t) => t.id === trackId),

    addToRecentlyPlayed: (track) =>
        set((state) => ({
            recentlyPlayed: [
                track,
                ...state.recentlyPlayed.filter((t) => t.id !== track.id).slice(0, 29),
            ],
        })),
}));
