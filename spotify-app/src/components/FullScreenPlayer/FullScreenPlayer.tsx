'use client';

import {
    ChevronDown, MoreHorizontal, Play, Pause, SkipBack, SkipForward,
    Shuffle, Repeat, Repeat1, Heart, Share2, ListMusic, Maximize2
} from 'lucide-react';
import { usePlayerStore } from '@/stores/playerStore';
import { useLibraryStore } from '@/stores/libraryStore';
import { formatDuration } from '@/lib/data';
import styles from './FullScreenPlayer.module.css';

export default function FullScreenPlayer() {
    const {
        currentTrack, isPlaying, progress, currentTime, shuffle, repeat,
        isFullScreenPlayer, togglePlay, next, previous, toggleShuffle,
        toggleRepeat, seek, setIsFullScreenPlayer
    } = usePlayerStore();
    const { isLiked, toggleLike } = useLibraryStore();

    if (!currentTrack) return null;

    const liked = isLiked(currentTrack.id);

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = ((e.clientX - rect.left) / rect.width) * 100;
        seek(Math.max(0, Math.min(100, percent)));
    };

    return (
        <div className={`${styles.overlay} ${isFullScreenPlayer ? styles.visible : styles.hidden}`}>
            <div className={styles.background} style={{ backgroundImage: `url(${currentTrack.coverUrl})` }} />
            <div className={styles.backgroundOverlay} />

            <div className={styles.content}>
                {/* Header */}
                <div className={styles.header}>
                    <button className={styles.closeBtn} onClick={() => setIsFullScreenPlayer(false)}>
                        <ChevronDown size={28} />
                    </button>
                    <div className={styles.headerTitle}>{currentTrack.album}</div>
                    <button className={styles.menuBtn}>
                        <MoreHorizontal size={24} />
                    </button>
                </div>

                {/* Album Art */}
                <div className={styles.albumArtContainer}>
                    <img
                        src={currentTrack.coverUrl}
                        alt={currentTrack.title}
                        className={styles.albumArt}
                    />
                </div>

                {/* Track Info */}
                <div className={styles.trackInfo}>
                    <div className={styles.trackDetails}>
                        <div className={styles.trackTitle}>{currentTrack.title}</div>
                        <div className={styles.trackArtist}>{currentTrack.artist}</div>
                    </div>
                    <button
                        className={`${styles.likeBtn} ${liked ? styles.liked : ''}`}
                        onClick={() => toggleLike(currentTrack)}
                    >
                        <Heart size={24} fill={liked ? 'currentColor' : 'none'} />
                    </button>
                </div>

                {/* Progress */}
                <div className={styles.progressSection}>
                    <div className={styles.progressBar} onClick={handleProgressClick}>
                        <div className={styles.progressFill} style={{ width: `${progress}%` }}>
                            <div className={styles.progressKnob} />
                        </div>
                    </div>
                    <div className={styles.timeRow}>
                        <span className={styles.time}>{formatDuration(currentTime)}</span>
                        <span className={styles.time}>-{formatDuration(currentTrack.duration - currentTime)}</span>
                    </div>
                </div>

                {/* Controls */}
                <div className={styles.controls}>
                    <button
                        className={`${styles.controlBtn} ${shuffle ? styles.active : ''}`}
                        onClick={toggleShuffle}
                    >
                        <Shuffle size={24} />
                    </button>
                    <button className={styles.controlBtn} onClick={previous}>
                        <SkipBack size={28} fill="white" />
                    </button>
                    <button className={styles.playPauseBtn} onClick={togglePlay}>
                        {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" style={{ marginLeft: 3 }} />}
                    </button>
                    <button className={styles.controlBtn} onClick={next}>
                        <SkipForward size={28} fill="white" />
                    </button>
                    <button
                        className={`${styles.controlBtn} ${repeat !== 'off' ? styles.active : ''}`}
                        onClick={toggleRepeat}
                    >
                        {repeat === 'one' ? <Repeat1 size={24} /> : <Repeat size={24} />}
                    </button>
                </div>

                {/* Bottom Actions */}
                <div className={styles.bottomActions}>
                    <button className={styles.actionBtn}>
                        <Share2 size={20} />
                    </button>
                    <button className={styles.actionBtn}>
                        <ListMusic size={20} />
                    </button>
                </div>

                {/* Lyrics teaser */}
                <div className={styles.lyricsSection}>
                    <div className={styles.lyricsHeader}>
                        <span className={styles.lyricsTitle}>Lyrics</span>
                        <button className={styles.lyricsMore}>
                            <Maximize2 size={12} />
                            MORE
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
