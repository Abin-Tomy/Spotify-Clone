'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import styles from './settings.module.css';

export default function SettingsPage() {
    const router = useRouter();
    const [audioQuality, setAudioQuality] = useState('high');
    const [crossfade, setCrossfade] = useState(false);
    const [autoplay, setAutoplay] = useState(true);
    const [showExplicit, setShowExplicit] = useState(true);

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                </button>
                <h1 className={styles.title}>Settings</h1>
            </div>

            {/* Account */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Account</h2>
                <div className={styles.item}>
                    <div>
                        <div className={styles.itemLabel}>Free Plan</div>
                        <div className={styles.itemDesc}>Current plan</div>
                    </div>
                    <ChevronRight size={20} color="var(--text-subdued)" />
                </div>
            </section>

            {/* Playback */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Playback</h2>

                <div className={styles.item}>
                    <div>
                        <div className={styles.itemLabel}>Audio Quality</div>
                        <div className={styles.itemDesc}>{audioQuality === 'high' ? 'High' : 'Normal'}</div>
                    </div>
                    <select
                        className={styles.select}
                        value={audioQuality}
                        onChange={(e) => setAudioQuality(e.target.value)}
                    >
                        <option value="low">Low</option>
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                        <option value="very_high">Very High</option>
                    </select>
                </div>

                <div className={styles.item}>
                    <div>
                        <div className={styles.itemLabel}>Crossfade</div>
                        <div className={styles.itemDesc}>Smooth transition between songs</div>
                    </div>
                    <label className={styles.toggle}>
                        <input type="checkbox" checked={crossfade} onChange={(e) => setCrossfade(e.target.checked)} />
                        <span className={styles.toggleSlider} />
                    </label>
                </div>

                <div className={styles.item}>
                    <div>
                        <div className={styles.itemLabel}>Autoplay</div>
                        <div className={styles.itemDesc}>Enjoy nonstop music</div>
                    </div>
                    <label className={styles.toggle}>
                        <input type="checkbox" checked={autoplay} onChange={(e) => setAutoplay(e.target.checked)} />
                        <span className={styles.toggleSlider} />
                    </label>
                </div>
            </section>

            {/* Content */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Content</h2>
                <div className={styles.item}>
                    <div>
                        <div className={styles.itemLabel}>Allow Explicit Content</div>
                        <div className={styles.itemDesc}>Turn on to play explicit content</div>
                    </div>
                    <label className={styles.toggle}>
                        <input type="checkbox" checked={showExplicit} onChange={(e) => setShowExplicit(e.target.checked)} />
                        <span className={styles.toggleSlider} />
                    </label>
                </div>
            </section>

            {/* AI Features */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>AI Features</h2>
                <div className={styles.item}>
                    <div>
                        <div className={styles.itemLabel}>Mood Classification</div>
                        <div className={styles.itemDesc}>AI powered mood tagging</div>
                    </div>
                    <div className={styles.badge}>Gemini</div>
                </div>
                <div className={styles.item}>
                    <div>
                        <div className={styles.itemLabel}>Smart Playlists</div>
                        <div className={styles.itemDesc}>AI-curated playlist suggestions</div>
                    </div>
                    <div className={styles.badge}>Gemini</div>
                </div>
            </section>

            {/* About */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>About</h2>
                <div className={styles.item}>
                    <div className={styles.itemLabel}>Version</div>
                    <div className={styles.itemDesc}>1.0.0</div>
                </div>
                <div className={styles.item}>
                    <div className={styles.itemLabel}>Music Provider</div>
                    <div className={styles.itemDesc}>Jamendo API v3</div>
                </div>
            </section>
        </div>
    );
}
