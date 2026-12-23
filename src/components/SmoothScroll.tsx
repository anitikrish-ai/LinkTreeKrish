'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/** Eased wheel and anchor scrolling. Touch keeps the phone's own momentum. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.09,
      autoRaf: true,
      anchors: { offset: -80 },
      // Leave the wheel alone while a dialog is open.
      virtualScroll: () => !document.querySelector('[role="dialog"]'),
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
