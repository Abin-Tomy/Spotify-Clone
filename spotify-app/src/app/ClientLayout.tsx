'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import BottomNav from '@/components/BottomNav/BottomNav';
import NowPlayingBar from '@/components/NowPlayingBar/NowPlayingBar';
import FullScreenPlayer from '@/components/FullScreenPlayer/FullScreenPlayer';
import { usePathname } from 'next/navigation';
import styles from './layout.module.css';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isLoginPage = pathname === '/login';

    if (isLoginPage) {
        return <>{children}</>;
    }

    return (
        <div className={styles.appLayout}>
            <Sidebar />
            <main className={styles.mainContent}>
                <div className={styles.scrollArea}>
                    {children}
                </div>
            </main>
            <NowPlayingBar />
            <BottomNav />
            <FullScreenPlayer />
        </div>
    );
}
