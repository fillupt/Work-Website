'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PANORAMA_PANELS, PANORAMA_PROGRESS_EVENT } from '@/app/lib/contactIntent';

export default function OpticalEffects() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  // Sync top horizon progress bar & drifting watermark with homepage horizontal panorama
  useEffect(() => {
    if (pathname === '/') {
      const handlePanoramaProgress = (event: Event) => {
        const custom = event as CustomEvent<number>;
        if (typeof custom.detail === 'number') {
          setProgress(Math.max(0, Math.min(1, custom.detail)));
        }
      };

      window.addEventListener(PANORAMA_PROGRESS_EVENT, handlePanoramaProgress);
      return () => window.removeEventListener(PANORAMA_PROGRESS_EVENT, handlePanoramaProgress);
    }

    // On subpages, track vertical scroll cleanly
    const handleScroll = () => {
      const h = document.documentElement;
      const denom = h.scrollHeight - h.clientHeight;
      if (denom <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, h.scrollTop / denom)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const barScale =
    pathname === '/'
      ? 1 / PANORAMA_PANELS.length + progress * (1 - 1 / PANORAMA_PANELS.length)
      : Math.max(0.08, progress);

  return (
    <>
      <div className="panorama-progress-track" aria-hidden="true">
        <div
          className="panorama-progress-fill"
          style={{ transform: `scaleX(${barScale.toFixed(4)})` }}
        />
      </div>
      <div
        className="editorial-watermark"
        style={{ transform: `translate3d(${(-progress * 180).toFixed(1)}px, 0, 0)` }}
        aria-hidden="true"
      >
        virtual eyes · aotearoa · optometry · vision science
      </div>
    </>
  );
}
