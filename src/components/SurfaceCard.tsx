import React from 'react';

/** A glass-look panel in plain CSS: nothing is redrawn while the page scrolls. */
export function SurfaceCard({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={`relative bg-white/70 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`}
    >
      {children}
    </div>
  );
}
