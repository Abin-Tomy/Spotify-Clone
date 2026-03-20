'use client';

import { Home, Search, Library, Plus, Heart, Music } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useLibraryStore } from '@/stores/libraryStore';
import styles from './Sidebar.module.css';

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { playlists, likedSongs } = useLibraryStore();

    return (
        <aside className={styles.sidebar}>
            {/* Logo */}
            <div className={styles.logo}>
                <svg className={styles.logoIcon} width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                <span className={styles.logoText}>Spotify</span>
            </div>

            {/* Main Navigation */}
            <nav className={styles.nav}>
                <button
                    className={`${styles.navItem} ${pathname === '/' ? styles.active : ''}`}
                    onClick={() => router.push('/')}
                >
                    <Home size={24} fill={pathname === '/' ? 'white' : 'none'} />
                    Home
                </button>
                <button
                    className={`${styles.navItem} ${pathname.startsWith('/search') ? styles.active : ''}`}
                    onClick={() => router.push('/search')}
                >
                    <Search size={24} />
                    Search
                </button>
            </nav>

            {/* Library */}
            <div className={styles.librarySection}>
                <div className={styles.libraryHeader}>
                    <button className={styles.libraryTitle} onClick={() => router.push('/library')}>
                        <Library size={24} />
                        Your Library
                    </button>
                    <button className={styles.addBtn}>
                        <Plus size={20} />
                    </button>
                </div>

                <div className={styles.libraryContent}>
                    {/* Liked Songs */}
                    <button className={styles.playlistItem} onClick={() => router.push('/playlist/liked-songs')}>
                        <div className={`${styles.playlistThumb} ${styles.likedSongsThumb}`}>
                            <Heart size={16} color="white" fill="white" />
                        </div>
                        <div className={styles.playlistInfo}>
                            <div className={styles.playlistName}>Liked Songs</div>
                            <div className={styles.playlistMeta}>
                                <Music size={12} />
                                <span>Playlist · {likedSongs.length} songs</span>
                            </div>
                        </div>
                    </button>

                    {/* User Playlists */}
                    {playlists.filter(p => p.id !== 'liked-songs').map((playlist) => (
                        <button
                            key={playlist.id}
                            className={styles.playlistItem}
                            onClick={() => router.push(`/playlist/${playlist.id}`)}
                        >
                            <div className={styles.playlistThumb}>
                                {playlist.coverUrl ? (
                                    <img src={playlist.coverUrl} alt={playlist.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 4 }} />
                                ) : (
                                    <Music size={20} color="var(--text-subdued)" />
                                )}
                            </div>
                            <div className={styles.playlistInfo}>
                                <div className={styles.playlistName}>
                                    {playlist.emoji && `${playlist.emoji} `}{playlist.name}
                                </div>
                                <div className={styles.playlistMeta}>
                                    <span>Playlist · {playlist.tracks.length} songs</span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </aside>
    );
}
