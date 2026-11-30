'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';

export type Lens = '1' | '2';
type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  lens: Lens;
  setLens: (lens: Lens) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
  isSwitching: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemPreferredLens(): Lens {
  try {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? '2' : '1';
    }
  } catch {
    // Fallback to light (Monograph) when matchMedia is unavailable
  }
  return '1';
}

function readInitialLensState(): { lens: Lens; explicit: boolean } {
  try {
    const savedLens = localStorage.getItem('lens');
    const legacyTheme = localStorage.getItem('theme');

    if (savedLens === '1' || savedLens === '2') {
      return { lens: savedLens, explicit: true };
    }
    if (legacyTheme === 'dark') {
      return { lens: '2', explicit: true };
    }
    if (legacyTheme === 'light') {
      return { lens: '1', explicit: true };
    }
  } catch {
    // Ignore storage access errors
  }

  return { lens: getSystemPreferredLens(), explicit: false };
}

function applyLensToDocument(lens: Lens) {
  const html = document.documentElement;
  const shouldBeDark = lens === '2';
  html.setAttribute('data-lens', lens);
  if (shouldBeDark) {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
  html.style.colorScheme = shouldBeDark ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLensState] = useState<Lens>('1');
  const [hasExplicitPreference, setHasExplicitPreference] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);

  // Sync client state with the anti-FOUC <head> script & live OS theme changes
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const initial = readInitialLensState();
      applyLensToDocument(initial.lens);
      setLensState(initial.lens);
      setHasExplicitPreference(initial.explicit);
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      if (!hasExplicitPreference) {
        const nextLens: Lens = e.matches ? '2' : '1';
        applyLensToDocument(nextLens);
        setLensState(nextLens);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [hasExplicitPreference]);

  const setLens = useCallback((nextLens: Lens) => {
    setHasExplicitPreference(true);
    try {
      localStorage.setItem('lens', nextLens);
      localStorage.setItem('theme', nextLens === '2' ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (nextLens === lens) {
      applyLensToDocument(nextLens);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      applyLensToDocument(nextLens);
      setLensState(nextLens);
      return;
    }

    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current);
    }
    setIsSwitching(true);
    switchTimerRef.current = window.setTimeout(() => {
      applyLensToDocument(nextLens);
      setLensState(nextLens);
      switchTimerRef.current = window.setTimeout(() => {
        setIsSwitching(false);
      }, 70);
    }, 120);
  }, [lens]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const setTheme = useCallback((newTheme: Theme) => {
    if (newTheme === 'system') {
      setHasExplicitPreference(false);
      try {
        localStorage.removeItem('lens');
        localStorage.setItem('theme', 'system');
      } catch {
        // Ignore storage errors
      }
      const sysLens = getSystemPreferredLens();
      applyLensToDocument(sysLens);
      setLensState(sysLens);
      return;
    }
    setLens(newTheme === 'dark' ? '2' : '1');
  }, [setLens]);

  const isDark = lens === '2';
  const theme: Theme = hasExplicitPreference ? (isDark ? 'dark' : 'light') : 'system';

  return (
    <ThemeContext.Provider value={{ lens, setLens, theme, setTheme, isDark, isSwitching }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
