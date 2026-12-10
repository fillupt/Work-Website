'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PANORAMA_PANELS, PANORAMA_PROGRESS_EVENT } from '@/app/lib/contactIntent';

export default function OpticalEffects() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [progress, setProgress] = useState(0);
  const barRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);

  // Sync top horizon progress bar & drifting watermark with homepage horizontal panorama
  useEffect(() => {
    if (isHome) {
      const handlePanoramaProgress = (event: Event) => {
        const custom = event as CustomEvent<number>;
        if (typeof custom.detail === 'number') {
          setProgress(Math.max(0, Math.min(1, custom.detail)));
        }
      };

      window.addEventListener(PANORAMA_PROGRESS_EVENT, handlePanoramaProgress);
      return () => window.removeEventListener(PANORAMA_PROGRESS_EVENT, handlePanoramaProgress);
    }

    // On subpages, prefer native compositor-thread CSS scroll-driven animations
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()');

    if (supportsScrollTimeline && !prefersReducedMotion) {
      if (barRef.current) barRef.current.style.transform = '';
      if (watermarkRef.current) watermarkRef.current.style.transform = '';
      return;
    }

    // JS fallback when scroll-driven animations are unsupported or reduced motion is preferred
    const handleScroll = () => {
      const h = document.documentElement;
      const denom = h.scrollHeight - h.clientHeight;
      const ratio = denom <= 0 ? 0 : Math.min(1, Math.max(0, h.scrollTop / denom));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.08, ratio).toFixed(4)})`;
      }
      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `translate3d(${(-ratio * 180).toFixed(1)}px, 0, 0)`;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const homeBarScale =
    1 / PANORAMA_PANELS.length + progress * (1 - 1 / PANORAMA_PANELS.length);

  return (
    <>
      <div className="panorama-progress-track" aria-hidden="true">
        <div
          ref={barRef}
          className={`panorama-progress-fill ${!isHome ? 'is-scroll-driven' : ''}`}
          style={isHome ? { transform: `scaleX(${homeBarScale.toFixed(4)})` } : undefined}
        />
      </div>
      <div
        ref={watermarkRef}
        className={`editorial-watermark ${!isHome ? 'is-scroll-driven' : ''}`}
        style={
          isHome
            ? { transform: `translate3d(${(-progress * 180).toFixed(1)}px, 0, 0)` }
            : undefined
        }
        aria-hidden="true"
      >
        virtual eyes · aotearoa · optometry · vision science
      </div>
    </>
  );
}
