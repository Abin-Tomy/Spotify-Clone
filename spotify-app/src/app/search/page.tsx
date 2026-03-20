'use client';

import { useState } from 'react';
import { Search as SearchIcon, Camera, MoreHorizontal } from 'lucide-react';
import { sampleTracks, sampleArtists, browseCategories } from '@/lib/data';
import { usePlayerStore } from '@/stores/playerStore';
import styles from './search.module.css';

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const { setQueue } = usePlayerStore();

    const filteredTracks = query
        ? sampleTracks.filter(t =>
            t.title.toLowerCase().includes(query.toLowerCase()) ||
            t.artist.toLowerCase().includes(query.toLowerCase()) ||
            t.album.toLowerCase().includes(query.toLowerCase())
        )
        : [];

    const filteredArtists = query
        ? sampleArtists.filter(a =>
            a.name.toLowerCase().includes(query.toLowerCase())
        )
        : [];

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Search</h1>

            {/* Search Input */}
            <div className={styles.searchWrap}>
                <SearchIcon size={20} className={styles.searchIcon} />
                <input
                    type="text"
                    placeholder="Artists, songs, or podcasts"
                    className={styles.searchInput}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button className={styles.cameraBtn}>
                    <Camera size={20} />
                </button>
            </div>

            {/* Search Results */}
            {query ? (
                <div className={styles.results}>
                    {/* Artists */}
                    {filteredArtists.length > 0 && (
                        <>
                            <h2 className={styles.sectionTitle}>Artists</h2>
                            {filteredArtists.map((artist) => (
                                <div key={artist.id} className={styles.resultItem}>
                                    <img src={artist.imageUrl} alt={artist.name} className={`${styles.resultImg} ${styles.resultImgRound}`} />
                                    <div className={styles.resultInfo}>
                                        <div className={styles.resultName}>{artist.name}</div>
                                        <div className={styles.resultMeta}>Artist</div>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}

                    {/* Songs */}
                    {filteredTracks.length > 0 && (
                        <>
                            <h2 className={styles.sectionTitle} style={{ marginTop: 24 }}>Songs</h2>
                            {filteredTracks.map((track) => (
                                <div
                                    key={track.id}
                                    className={styles.resultItem}
                                    onClick={() => setQueue([track], 0)}
                                >
                                    <img src={track.coverUrl} alt={track.title} className={styles.resultImg} />
                                    <div className={styles.resultInfo}>
                                        <div className={styles.resultName}>{track.title}</div>
                                        <div className={styles.resultMeta}>Song · {track.artist}</div>
                                    </div>
                                    <button className={styles.resultMore}>
                                        <MoreHorizontal size={20} />
                                    </button>
                                </div>
                            ))}
                        </>
                    )}

                    {filteredTracks.length === 0 && filteredArtists.length === 0 && (
                        <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-subdued)' }}>
                            No results found for &quot;{query}&quot;
                        </div>
                    )}
                </div>
            ) : (
                <>
                    {/* Your top genres */}
                    <h2 className={styles.sectionTitle}>Your top genres</h2>
                    <div className={styles.categoryGrid}>
                        {browseCategories.slice(0, 4).map((cat) => (
                            <div
                                key={cat.id}
                                className={styles.categoryCard}
                                style={{ backgroundColor: cat.color }}
                            >
                                <span className={styles.categoryName}>{cat.name}</span>
                                <img
                                    src={`https://picsum.photos/seed/${cat.id}/100/100`}
                                    alt={cat.name}
                                    className={styles.categoryImg}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Browse all */}
                    <h2 className={styles.sectionTitle}>Browse all</h2>
                    <div className={styles.categoryGrid}>
                        {browseCategories.map((cat) => (
                            <div
                                key={cat.id}
                                className={styles.categoryCard}
                                style={{ backgroundColor: cat.color }}
                            >
                                <span className={styles.categoryName}>{cat.name}</span>
                                <img
                                    src={`https://picsum.photos/seed/${cat.id}2/100/100`}
                                    alt={cat.name}
                                    className={styles.categoryImg}
                                />
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
