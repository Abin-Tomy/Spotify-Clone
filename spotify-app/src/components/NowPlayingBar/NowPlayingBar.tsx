'use client';

import {
    Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1,
    Heart, Volume2, Volume1, VolumeX, ListMusic
} from 'lucide-react';
import { usePlayerStore } from '@/stores/playerStore';
import { useLibraryStore } from '@/stores/libraryStore';
import { useRouter } from 'next/navigation';
import { formatDuration } from '@/lib/data';
import styles from './NowPlayingBar.module.css';

export default function NowPlayingBar() {
    const {
        currentTrack, isPlaying, progress, currentTime, volume, isMuted,
        shuffle, repeat, togglePlay, next, previous, toggleShuffle,
        toggleRepeat, setVolume, toggleMute, seek, setIsFullScreenPlayer
    } = usePlayerStore();
    const { isLiked, toggleLike } = useLibraryStore();
    const router = useRouter();

    if (!currentTrack) return null;

    const liked = isLiked(currentTrack.id);

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = ((e.clientX - rect.left) / rect.width) * 100;
        seek(Math.max(0, Math.min(100, percent)));
    };

    const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = ((e.clientX - rect.left) / rect.width) * 100;
        setVolume(Math.max(0, Math.min(100, percent)));
    };

    const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 50 ? Volume1 : Volume2;

    return (
        <>
            {/* Desktop Now Playing Bar */}
            <div className={styles.nowPlayingBar}>
                {/* Left - Track Info */}
                <div className={styles.trackInfo}>
                    <img
                        src={currentTrack.coverUrl}
                        alt={currentTrack.title}
                        className={styles.albumArt}
                        onClick={() => setIsFullScreenPlayer(true)}
                    />
                    <div className={styles.trackDetails}>
                        <div className={styles.trackTitle}>{currentTrack.title}</div>
                        <div className={styles.trackArtist}>{currentTrack.artist}</div>
                    </div>
                    <button
                        className={`${styles.likeBtn} ${liked ? styles.liked : ''}`}
                        onClick={() => toggleLike(currentTrack)}
                    >
                        <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
                    </button>
                </div>

                {/* Center - Controls */}
                <div className={styles.controls}>
                    <div className={styles.controlButtons}>
                        <button
                            className={`${styles.controlBtn} ${shuffle ? styles.active : ''}`}
                            onClick={toggleShuffle}
                        >
                            <Shuffle size={16} />
                        </button>
                        <button className={styles.controlBtn} onClick={previous}>
                            <SkipBack size={20} fill="currentColor" />
                        </button>
                        <button className={styles.playPauseBtn} onClick={togglePlay}>
                            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />}
                        </button>
                        <button className={styles.controlBtn} onClick={next}>
                            <SkipForward size={20} fill="currentColor" />
                        </button>
                        <button
                            className={`${styles.controlBtn} ${repeat !== 'off' ? styles.active : ''}`}
                            onClick={toggleRepeat}
                        >
                            {repeat === 'one' ? <Repeat1 size={16} /> : <Repeat size={16} />}
                        </button>
                    </div>

                    <div className={styles.progressContainer}>
                        <span className={styles.time}>{formatDuration(currentTime)}</span>
                        <div className={styles.progressBar} onClick={handleProgressClick}>
                            <div className={styles.progressFill} style={{ width: `${progress}%` }}>
                                <div className={styles.progressKnob} />
                            </div>
                        </div>
                        <span className={styles.time}>{formatDuration(currentTrack.duration)}</span>
                    </div>
                </div>

                {/* Right - Volume & extras */}
                <div className={styles.rightControls}>
                    <button className={styles.controlBtn} onClick={() => router.push('/queue')}>
                        <ListMusic size={16} />
                    </button>
                    <div className={styles.volumeControl}>
                        <button className={styles.volumeBtn} onClick={toggleMute}>
                            <VolumeIcon size={16} />
                        </button>
                        <div className={styles.volumeBar} onClick={handleVolumeClick}>
                            <div className={styles.volumeFill} style={{ width: `${isMuted ? 0 : volume}%` }} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Mini Player */}
            <div className={styles.miniPlayer} onClick={() => setIsFullScreenPlayer(true)}>
                <img
                    src={currentTrack.coverUrl}
                    alt={currentTrack.title}
                    className={styles.miniAlbumArt}
                />
                <div className={styles.miniInfo}>
                    <div className={styles.miniTitle}>{currentTrack.title}</div>
                    <div className={styles.miniArtist}>{currentTrack.artist}</div>
                </div>
                <div className={styles.miniControls}>
                    <button className={styles.miniBtn} onClick={(e) => { e.stopPropagation(); toggleLike(currentTrack); }}>
                        <Heart size={20} fill={liked ? '#1DB954' : 'none'} color={liked ? '#1DB954' : 'white'} />
                    </button>
                    <button className={styles.miniBtn} onClick={(e) => { e.stopPropagation(); togglePlay(); }}>
                        {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}
                    </button>
                </div>
                <div className={styles.miniProgressBar}>
                    <div className={styles.miniProgressFill} style={{ width: `${progress}%` }} />
                </div>
            </div>
        </>
    );
}
