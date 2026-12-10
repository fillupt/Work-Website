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

function getSystemPreferredScheme(): 'light' | 'dark' {
  try {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
  } catch {
    // Fallback to Daylight when matchMedia is unavailable
  }
  return 'light';
}

function readStoredSchemeOverride(): 'light' | 'dark' | null {
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }

    const savedLens = localStorage.getItem('lens');
    if (savedLens === '2') return 'dark';
    if (savedLens === '1') return 'light';

    const legacyTheme = localStorage.getItem('theme');
    if (legacyTheme === 'dark' || legacyTheme === 'light') {
      return legacyTheme;
    }
  } catch {
    // Ignore storage access errors
  }

  return null;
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

function applySchemeToDocument(override: 'light' | 'dark' | null): Lens {
  const html = document.documentElement;
  const metaValue = override ?? 'light dark';
  const resolvedScheme = override ?? getSystemPreferredScheme();
  const shouldBeDark = resolvedScheme === 'dark';

  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    document.head.appendChild(meta);
  }
  meta.content = metaValue;

  html.setAttribute('data-lens', shouldBeDark ? '2' : '1');
  html.classList.toggle('dark', shouldBeDark);
  html.style.colorScheme = metaValue;

  return shouldBeDark ? '2' : '1';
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

  // Sync client state with the anti-FOUC <head> script & cross-tab storage updates
  useEffect(() => {
    const syncFromStorage = () => {
      const override = readStoredSchemeOverride();
      const resolvedLens = applySchemeToDocument(override);
      const initialLayout = readInitialLayoutMode();
      applyLayoutToDocument(initialLayout);
      setLensState(resolvedLens);
      setHasExplicitPreference(override !== null);
      setLayoutModeState(initialLayout);
    };

    const rafId = window.requestAnimationFrame(syncFromStorage);
    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === 'color-scheme' || e.key === 'lens' || e.key === 'theme' || e.key === 'layout-mode') {
        syncFromStorage();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = () => {
      if (!hasExplicitPreference) {
        const nextLens = applySchemeToDocument(null);
        setLensState(nextLens);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [hasExplicitPreference]);

  const setLens = useCallback((nextLens: Lens) => {
    const targetScheme: 'light' | 'dark' = nextLens === '2' ? 'dark' : 'light';
    const systemScheme = getSystemPreferredScheme();
    const nextOverride: 'light' | 'dark' | null =
      targetScheme === systemScheme ? null : targetScheme;

    setHasExplicitPreference(nextOverride !== null);
    try {
      if (nextOverride) {
        localStorage.setItem('color-scheme', nextOverride);
      } else {
        localStorage.removeItem('color-scheme');
      }
      localStorage.removeItem('lens');
      localStorage.removeItem('theme');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (nextLens === lens) {
      applySchemeToDocument(nextOverride);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      applySchemeToDocument(nextOverride);
      setLensState(nextLens);
      return;
    }

    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current);
    }
    setIsSwitching(true);
    applySchemeToDocument(nextOverride);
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
        localStorage.removeItem('color-scheme');
        localStorage.removeItem('lens');
        localStorage.removeItem('theme');
      } catch {
        // Ignore storage errors
      }
      const sysLens = applySchemeToDocument(null);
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
