'use client';

import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Heart, Download, MoreHorizontal, Play, Clock } from 'lucide-react';
import { sampleAlbums, formatDuration } from '@/lib/data';
import { usePlayerStore } from '@/stores/playerStore';
import styles from './album.module.css';

export default function AlbumPage() {
    const params = useParams();
    const router = useRouter();
    const { setQueue, currentTrack, isPlaying } = usePlayerStore();

    const album = sampleAlbums.find(a => a.id === params.id);

    if (!album) {
        return (
            <div className={styles.page}>
                <p style={{ padding: 32, color: 'var(--text-subdued)' }}>Album not found</p>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.gradient} style={{ background: `linear-gradient(180deg, #4a3070 0%, var(--bg-base) 340px)` }} />

            <div className={styles.content}>
                {/* Back button */}
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                </button>

                {/* Album Header */}
                <div className={styles.albumHeader}>
                    <img src={album.coverUrl} alt={album.name} className={styles.albumArt} />
                    <div className={styles.albumInfo}>
                        <span className={styles.albumType}>Album</span>
                        <h1 className={styles.albumTitle}>{album.name}</h1>
                        <div className={styles.albumMeta}>
                            <span className={styles.artistName}>{album.artist}</span>
                            <span className={styles.dot}>·</span>
                            <span>{album.year}</span>
                            <span className={styles.dot}>·</span>
                            <span>{album.tracks.length} songs</span>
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
                    <button className="play-btn large" onClick={() => setQueue(album.tracks, 0)}>
                        <Play size={24} fill="currentColor" />
                    </button>
                </div>

                {/* Track List */}
                <div className={styles.trackList}>
                    {/* Desktop header */}
                    <div className={styles.trackHeader}>
                        <span className={styles.trackNum}>#</span>
                        <span className={styles.trackTitleCol}>Title</span>
                        <span className={styles.trackDuration}><Clock size={16} /></span>
                    </div>

                    {album.tracks.map((track, index) => (
                        <div
                            key={track.id}
                            className={`${styles.trackRow} ${currentTrack?.id === track.id ? styles.trackActive : ''}`}
                            onClick={() => setQueue(album.tracks, index)}
                        >
                            <span className={styles.trackNum}>
                                {currentTrack?.id === track.id && isPlaying ? (
                                    <span className={styles.playingBars}>▶</span>
                                ) : (
                                    index + 1
                                )}
                            </span>
                            <div className={styles.trackMain}>
                                <div className={styles.trackName}>{track.title}</div>
                                <div className={styles.trackArtist}>{track.artist}</div>
                            </div>
                            <span className={styles.trackDuration}>{formatDuration(track.duration)}</span>
                            <button className={styles.trackMore}>
                                <MoreHorizontal size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
