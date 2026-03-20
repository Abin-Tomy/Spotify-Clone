'use client';

import { Play } from 'lucide-react';
import { usePlayerStore } from '@/stores/playerStore';
import { sampleTracks, sampleAlbums, sampleArtists, moodPlaylists } from '@/lib/data';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function HomePage() {
  const { setQueue } = usePlayerStore();
  const router = useRouter();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const quickAccessItems = [
    ...moodPlaylists.slice(0, 4).map(p => ({
      id: p.id,
      name: `${p.emoji} ${p.name.split(' ').slice(0, 2).join(' ')}`,
      img: p.coverUrl,
      tracks: p.tracks,
    })),
    { id: 'a1', name: sampleAlbums[0].name, img: sampleAlbums[0].coverUrl, tracks: sampleAlbums[0].tracks },
    { id: 'a2', name: sampleAlbums[1].name, img: sampleAlbums[1].coverUrl, tracks: sampleAlbums[1].tracks },
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.greeting}>{getGreeting()}</h1>

      {/* Quick Access Grid */}
      <div className={styles.quickAccess}>
        {quickAccessItems.map((item) => (
          <div
            key={item.id}
            className={styles.quickCard}
            onClick={() => setQueue(item.tracks, 0)}
          >
            <img src={item.img} alt={item.name} className={styles.quickCardImg} />
            <span className={styles.quickCardName}>{item.name}</span>
          </div>
        ))}
      </div>

      {/* AI Mood Playlists */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>AI Mood Playlists</h2>
          <button className={styles.seeAll}>Show all</button>
        </div>
        <div className={styles.cardRow}>
          {moodPlaylists.map((playlist) => (
            <div
              key={playlist.id}
              className={styles.card}
              onClick={() => router.push(`/playlist/${playlist.id}`)}
            >
              <div className={styles.cardImgWrap}>
                <img src={playlist.coverUrl} alt={playlist.name} className={styles.cardImg} />
                <button
                  className={styles.cardPlayBtn}
                  onClick={(e) => { e.stopPropagation(); setQueue(playlist.tracks, 0); }}
                >
                  <Play size={22} fill="currentColor" />
                </button>
              </div>
              <div className={styles.cardTitle}>{playlist.emoji} {playlist.name.split(' ').slice(0, -1).join(' ')}</div>
              <div className={styles.cardSubtitle}>{playlist.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Played / Made for You */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Made for you</h2>
          <button className={styles.seeAll}>Show all</button>
        </div>
        <div className={styles.cardRow}>
          {sampleAlbums.slice(0, 6).map((album) => (
            <div
              key={album.id}
              className={styles.card}
              onClick={() => router.push(`/album/${album.id}`)}
            >
              <div className={styles.cardImgWrap}>
                <img src={album.coverUrl} alt={album.name} className={styles.cardImg} />
                <button
                  className={styles.cardPlayBtn}
                  onClick={(e) => { e.stopPropagation(); setQueue(album.tracks, 0); }}
                >
                  <Play size={22} fill="currentColor" />
                </button>
              </div>
              <div className={styles.cardTitle}>{album.name}</div>
              <div className={styles.cardSubtitle}>{album.artist}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Artists */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Popular artists</h2>
          <button className={styles.seeAll}>Show all</button>
        </div>
        <div className={styles.cardRow}>
          {sampleArtists.slice(0, 6).map((artist) => (
            <div
              key={artist.id}
              className={styles.card}
            >
              <div className={styles.cardImgWrap}>
                <img src={artist.imageUrl} alt={artist.name} className={`${styles.cardImg} ${styles.cardImgRound}`} />
                <button className={styles.cardPlayBtn}>
                  <Play size={22} fill="currentColor" />
                </button>
              </div>
              <div className={styles.cardTitle}>{artist.name}</div>
              <div className={styles.cardSubtitle}>Artist</div>
            </div>
          ))}
        </div>
      </section>

      {/* Editor's Picks */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Editor&apos;s picks</h2>
          <button className={styles.seeAll}>Show all</button>
        </div>
        <div className={styles.cardRow}>
          {sampleTracks.slice(0, 6).map((track) => (
            <div
              key={track.id}
              className={styles.card}
              onClick={() => setQueue([track], 0)}
            >
              <div className={styles.cardImgWrap}>
                <img src={track.coverUrl} alt={track.title} className={styles.cardImg} />
                <button
                  className={styles.cardPlayBtn}
                  onClick={(e) => { e.stopPropagation(); setQueue([track], 0); }}
                >
                  <Play size={22} fill="currentColor" />
                </button>
              </div>
              <div className={styles.cardTitle}>{track.title}</div>
              <div className={styles.cardSubtitle}>{track.artist}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
