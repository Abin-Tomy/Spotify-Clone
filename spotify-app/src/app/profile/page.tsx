'use client';

import { ChevronLeft, Settings, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { sampleArtists, sampleTracks } from '@/lib/data';
import styles from './profile.module.css';

export default function ProfilePage() {
    const router = useRouter();

    return (
        <div className={styles.page}>
            <div className={styles.gradient} />

            <div className={styles.content}>
                <div className={styles.topActions}>
                    <button className={styles.backBtn} onClick={() => router.back()}>
                        <ChevronLeft size={24} />
                    </button>
                    <button className={styles.settingsBtn} onClick={() => router.push('/settings')}>
                        <Settings size={24} />
                    </button>
                </div>

                {/* Profile header */}
                <div className={styles.profileHeader}>
                    <div className={styles.avatar}>M</div>
                    <h1 className={styles.displayName}>Music Lover</h1>
                    <div className={styles.stats}>
                        <span>3 playlists</span>
                        <span className={styles.dot}>·</span>
                        <span>12 followers</span>
                        <span className={styles.dot}>·</span>
                        <span>28 following</span>
                    </div>
                    <button className="btn-outline" style={{ marginTop: 16 }}>Edit profile</button>
                </div>

                {/* Top Artists */}
                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Top artists this month</h2>
                        <button className={styles.seeAll}>Show all</button>
                    </div>
                    <div className={styles.artistGrid}>
                        {sampleArtists.slice(0, 4).map((artist) => (
                            <div key={artist.id} className={styles.artistCard}>
                                <img src={artist.imageUrl} alt={artist.name} className={styles.artistImg} />
                                <div className={styles.artistName}>{artist.name}</div>
                                <div className={styles.artistLabel}>Artist</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Top Tracks */}
                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Top tracks this month</h2>
                        <button className={styles.seeAll}>Show all</button>
                    </div>
                    {sampleTracks.slice(0, 5).map((track, i) => (
                        <div key={track.id} className={styles.trackItem}>
                            <img src={track.coverUrl} alt={track.title} className={styles.trackImg} />
                            <div className={styles.trackInfo}>
                                <div className={styles.trackName}>{track.title}</div>
                                <div className={styles.trackArtist}>{track.artist}</div>
                            </div>
                            <ChevronRight size={20} color="var(--text-subdued)" />
                        </div>
                    ))}
                </section>
            </div>
        </div>
    );
}
