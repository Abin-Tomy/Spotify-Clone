'use client';

import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Heart, Download, MoreHorizontal, Play, Clock, Search, Shuffle } from 'lucide-react';
import { moodPlaylists, sampleTracks, formatDuration } from '@/lib/data';
import { usePlayerStore } from '@/stores/playerStore';
import { useLibraryStore } from '@/stores/libraryStore';
import { useState } from 'react';
import styles from './playlist.module.css';

export default function PlaylistPage() {
    const params = useParams();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const { setQueue, currentTrack, isPlaying } = usePlayerStore();
    const { playlists, likedSongs } = useLibraryStore();

    // Find the playlist
    let playlist;
    let tracks: typeof sampleTracks = [];
    let playlistName = '';
    let playlistDescription = '';
    let coverUrl = '';
    let gradientColor = '#4a3070';

    if (params.id === 'liked-songs') {
        playlistName = 'Liked Songs';
        playlistDescription = `${likedSongs.length} songs`;
        tracks = likedSongs;
        gradientColor = '#5038a0';
    } else {
        const moodPlaylist = moodPlaylists.find(p => p.id === params.id);
        const userPlaylist = playlists.find(p => p.id === params.id);

        if (moodPlaylist) {
            playlistName = `${moodPlaylist.emoji} ${moodPlaylist.name}`;
            playlistDescription = moodPlaylist.description;
            coverUrl = moodPlaylist.coverUrl;
            tracks = moodPlaylist.tracks;
            gradientColor = moodPlaylist.color;
        } else if (userPlaylist) {
            playlistName = userPlaylist.name;
            playlistDescription = userPlaylist.description || '';
            coverUrl = userPlaylist.coverUrl || '';
            tracks = userPlaylist.tracks;
        }
    }

    const filteredTracks = searchQuery
        ? tracks.filter(t =>
            t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.artist.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : tracks;

    return (
        <div className={styles.page}>
            <div className={styles.gradient} style={{ background: `linear-gradient(180deg, ${gradientColor} 0%, var(--bg-base) 340px)` }} />

            <div className={styles.content}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                </button>

                {/* Playlist Header */}
                <div className={styles.playlistHeader}>
                    {params.id === 'liked-songs' ? (
                        <div className={styles.likedArt}>
                            <Heart size={48} color="white" fill="white" />
                        </div>
                    ) : coverUrl ? (
                        <img src={coverUrl} alt={playlistName} className={styles.playlistArt} />
                    ) : (
                        <div className={styles.defaultArt}>♫</div>
                    )}
                    <div className={styles.playlistInfo}>
                        <span className={styles.playlistType}>Playlist</span>
                        <h1 className={styles.playlistTitle}>{playlistName}</h1>
                        <p className={styles.playlistDesc}>{playlistDescription}</p>
                        <div className={styles.playlistMeta}>
                            <span>{tracks.length} songs</span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className={styles.actions}>
                    <button className={styles.actionBtn}>
                        <Heart size={24} />
                    </button>
                    <button className={styles.actionBtn}>
                        <Download size={24} />
                    </button>
                    <button className={styles.actionBtn}>
                        <MoreHorizontal size={24} />
                    </button>
                    <div style={{ flex: 1 }} />
                    <button className={styles.shuffleBtn} onClick={() => setQueue([...tracks].sort(() => Math.random() - 0.5), 0)}>
                        <Shuffle size={20} />
                    </button>
                    <button className="play-btn large" onClick={() => setQueue(tracks, 0)}>
                        <Play size={24} fill="currentColor" />
                    </button>
                </div>

                {/* Search within playlist */}
                <div className={styles.playlistSearch}>
                    <Search size={16} color="var(--text-subdued)" />
                    <input
                        type="text"
                        placeholder="Find in playlist"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>

                {/* Track List */}
                <div className={styles.trackList}>
                    <div className={styles.trackHeader}>
                        <span className={styles.trackNum}>#</span>
                        <span className={styles.trackTitleCol}>Title</span>
                        <span className={styles.trackAlbumCol}>Album</span>
                        <span className={styles.trackDuration}><Clock size={16} /></span>
                    </div>

                    {filteredTracks.map((track, index) => (
                        <div
                            key={track.id}
                            className={`${styles.trackRow} ${currentTrack?.id === track.id ? styles.trackActive : ''}`}
                            onClick={() => setQueue(filteredTracks, index)}
                        >
                            <span className={styles.trackNum}>
                                {currentTrack?.id === track.id && isPlaying ? (
                                    <span className={styles.playingIndicator}>▶</span>
                                ) : (
                                    index + 1
                                )}
                            </span>
                            <div className={styles.trackMain}>
                                <img src={track.coverUrl} alt={track.title} className={styles.trackImg} />
                                <div className={styles.trackInfo}>
                                    <div className={styles.trackName}>{track.title}</div>
                                    <div className={styles.trackArtist}>{track.artist}</div>
                                </div>
                            </div>
                            <span className={styles.trackAlbum}>{track.album}</span>
                            <span className={styles.trackDuration}>{formatDuration(track.duration)}</span>
                            <button className={styles.trackMore} onClick={(e) => e.stopPropagation()}>
                                <MoreHorizontal size={16} />
                            </button>
                        </div>
                    ))}

                    {filteredTracks.length === 0 && (
                        <div className={styles.empty}>
                            {searchQuery ? `No results for "${searchQuery}"` : 'No tracks in this playlist yet'}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
