'use client';

import React, { useEffect, useState } from 'react';
import { GlassBadge } from '@/components/liquid-glass/glass-badge';

/** The flowing glass badge on computers; a still one on touch screens, where its constant redraw costs too much. */
export function StatusBadge({ children, className = '', speed }: { children: string; className?: string; speed?: number }) {
  const [flowing, setFlowing] = useState(false);
  useEffect(() => {
    setFlowing(window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches);
  }, []);

  return flowing ? (
    <GlassBadge speed={speed} className={className}>{children}</GlassBadge>
  ) : (
    <span className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white whitespace-nowrap">
      {children}
    </span>
  );
}
