'use client';

import { Home, Search, Library } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import styles from './BottomNav.module.css';

export default function BottomNav() {
    const pathname = usePathname();
    const router = useRouter();

    if (pathname === '/login') return null;

    return (
        <nav className={styles.bottomNav}>
            <div className={styles.navItems}>
                <button
                    className={`${styles.navBtn} ${pathname === '/' ? styles.active : ''}`}
                    onClick={() => router.push('/')}
                >
                    <Home size={24} fill={pathname === '/' ? 'white' : 'none'} />
                    <span>Home</span>
                </button>
                <button
                    className={`${styles.navBtn} ${pathname.startsWith('/search') ? styles.active : ''}`}
                    onClick={() => router.push('/search')}
                >
                    <Search size={24} />
                    <span>Search</span>
                </button>
                <button
                    className={`${styles.navBtn} ${pathname.startsWith('/library') ? styles.active : ''}`}
                    onClick={() => router.push('/library')}
                >
                    <Library size={24} />
                    <span>Your Library</span>
                </button>
            </div>
        </nav>
    );
}
