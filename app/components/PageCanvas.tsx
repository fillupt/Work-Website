'use client';

import { ReactNode } from 'react';
import { useTheme } from '@/app/providers/ThemeProvider';

export default function PageCanvas({ children }: { children: ReactNode }) {
  const { isSwitching } = useTheme();

  return (
    <main className={`page-canvas relative z-10 flex-1 ${isSwitching ? 'lens-clicking' : ''}`}>
      {children}
    </main>
  );
}
