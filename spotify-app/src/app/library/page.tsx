'use client';

import { useState } from 'react';
import { Plus, Grid, Heart, Music } from 'lucide-react';
import { useLibraryStore } from '@/stores/libraryStore';
import { sampleArtists, moodPlaylists } from '@/lib/data';
import { useRouter } from 'next/navigation';
import styles from './library.module.css';

type FilterType = 'all' | 'playlists' | 'artists' | 'albums';

export default function LibraryPage() {
    const [filter, setFilter] = useState<FilterType>('all');
    const { playlists, likedSongs } = useLibraryStore();
    const router = useRouter();

    const filters: { label: string; value: FilterType }[] = [
        { label: 'Playlists', value: 'playlists' },
        { label: 'Artists', value: 'artists' },
        { label: 'Albums', value: 'albums' },
    ];

    const allPlaylists = [
        ...playlists,
        ...moodPlaylists.map(mp => ({
            id: mp.id,
            name: `${mp.emoji} ${mp.name}`,
            description: mp.description,
            coverUrl: mp.coverUrl,
            tracks: mp.tracks,
            createdAt: new Date().toISOString(),
        })),
    ];

    return (
        <div className={styles.page}>
            {/* Header */}
            <div className={styles.header}>
                <div className={styles.avatar}>
                    <span>M</span>
                </div>
                <h1 className={styles.title}>Your Library</h1>
                <button className={styles.addBtn}>
                    <Plus size={24} />
                </button>
                <button className={styles.gridBtn}>
                    <Grid size={20} />
                </button>
            </div>

            {/* Filter chips */}
            <div className={styles.filters}>
                {filters.map((f) => (
                    <button
                        key={f.value}
                        className={`chip ${filter === f.value ? 'active' : ''}`}
                        onClick={() => setFilter(filter === f.value ? 'all' : f.value)}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Sort */}
            <div className={styles.sort}>
                <span className={styles.sortLabel}>↕ Recently played</span>
            </div>

            {/* List */}
            <div className={styles.list}>
                {/* Liked Songs */}
                {(filter === 'all' || filter === 'playlists') && (
                    <button className={styles.item} onClick={() => router.push('/playlist/liked-songs')}>
                        <div className={styles.likedThumb}>
                            <Heart size={16} color="white" fill="white" />
                        </div>
                        <div className={styles.itemInfo}>
                            <div className={styles.itemName}>Liked Songs</div>
                            <div className={styles.itemMeta}>
                                <Music size={12} />
                                <span>Playlist · {likedSongs.length} songs</span>
                            </div>
                        </div>
                    </button>
                )}

                {/* Playlists */}
                {(filter === 'all' || filter === 'playlists') && allPlaylists.filter(p => p.id !== 'liked-songs').map((playlist) => (
                    <button
                        key={playlist.id}
                        className={styles.item}
                        onClick={() => router.push(`/playlist/${playlist.id}`)}
                    >
                        <div className={styles.thumb}>
                            {playlist.coverUrl ? (
                                <img src={playlist.coverUrl} alt={playlist.name} className={styles.thumbImg} />
                            ) : (
                                <Music size={20} color="var(--text-subdued)" />
                            )}
                        </div>
                        <div className={styles.itemInfo}>
                            <div className={styles.itemName}>{playlist.name}</div>
                            <div className={styles.itemMeta}>
                                <span>Playlist · {playlist.tracks.length} songs</span>
                            </div>
                        </div>
                    </button>
                ))}

                {/* Artists */}
                {(filter === 'all' || filter === 'artists') && sampleArtists.slice(0, 6).map((artist) => (
                    <button key={artist.id} className={styles.item}>
                        <img src={artist.imageUrl} alt={artist.name} className={styles.artistThumb} />
                        <div className={styles.itemInfo}>
                            <div className={styles.itemName}>{artist.name}</div>
                            <div className={styles.itemMeta}>
                                <span>Artist</span>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
