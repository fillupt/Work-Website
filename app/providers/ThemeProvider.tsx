'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';

export type Lens = '1' | '2';
export type LayoutMode = 'editorial' | 'tiles';
type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  lens: Lens;
  setLens: (lens: Lens) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
  isSwitching: boolean;
  layoutMode: LayoutMode;
  setLayoutMode: (mode: LayoutMode) => void;
  isMorphing: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemPreferredLens(): Lens {
  try {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? '2' : '1';
    }
  } catch {
    // Fallback to Daylight when matchMedia is unavailable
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

function readInitialLayoutMode(): LayoutMode {
  try {
    const saved = localStorage.getItem('layout-mode');
    if (saved === 'editorial' || saved === 'tiles') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'editorial';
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

function applyLayoutToDocument(mode: LayoutMode) {
  document.documentElement.setAttribute('data-layout', mode);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLensState] = useState<Lens>('1');
  const [hasExplicitPreference, setHasExplicitPreference] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const [layoutMode, setLayoutModeState] = useState<LayoutMode>('editorial');
  const [isMorphing, setIsMorphing] = useState(false);

  const switchTimerRef = useRef<number | null>(null);
  const morphTimerRef = useRef<number | null>(null);

  // Sync client state with the anti-FOUC <head> script & live OS theme changes
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const initialLens = readInitialLensState();
      const initialLayout = readInitialLayoutMode();
      applyLensToDocument(initialLens.lens);
      applyLayoutToDocument(initialLayout);
      setLensState(initialLens.lens);
      setHasExplicitPreference(initialLens.explicit);
      setLayoutModeState(initialLayout);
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
    applyLensToDocument(nextLens);
    setLensState(nextLens);
    switchTimerRef.current = window.setTimeout(() => {
      setIsSwitching(false);
    }, 210);
  }, [lens]);

  const setLayoutMode = useCallback((nextMode: LayoutMode) => {
    try {
      localStorage.setItem('layout-mode', nextMode);
    } catch {
      // Ignore storage errors
    }

    if (nextMode === layoutMode) {
      applyLayoutToDocument(nextMode);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      applyLayoutToDocument(nextMode);
      setLayoutModeState(nextMode);
      return;
    }

    if (morphTimerRef.current) {
      window.clearTimeout(morphTimerRef.current);
    }

    // Phase 1: crisp Metro turnstile recede
    setIsMorphing(true);
    morphTimerRef.current = window.setTimeout(() => {
      applyLayoutToDocument(nextMode);
      setLayoutModeState(nextMode);
      // Phase 2: release morph so new layout feathers cleanly into focus
      morphTimerRef.current = window.setTimeout(() => {
        setIsMorphing(false);
      }, 30);
    }, 170);
  }, [layoutMode]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
      if (morphTimerRef.current) window.clearTimeout(morphTimerRef.current);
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
    <ThemeContext.Provider
      value={{
        lens,
        setLens,
        theme,
        setTheme,
        isDark,
        isSwitching,
        layoutMode,
        setLayoutMode,
        isMorphing,
      }}
    >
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
