'use client';

import React, { useEffect, useState, useRef } from 'react';
import { SunIcon, MoonIcon } from './icons/SocialIcons';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const transitionTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = stored === 'dark' || stored === 'light' ? stored === 'dark' : prefersDark;
    setIsDark(dark);
    applyTheme(dark, false);
  }, []);

  const applyTheme = (dark: boolean, animate = true) => {
    const root = document.documentElement;

    // Smooth cross-fade during the switch rather than an instant flip.
    if (animate && mounted) {
      root.classList.add('theme-transition');
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
      transitionTimer.current = setTimeout(() => {
        root.classList.remove('theme-transition');
      }, 350);
    }

    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const handleToggle = () => {
    const next = !isDark;
    setIsDark(next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // localStorage access restricted
    }
    applyTheme(next, true);
  };

  // Prevent layout shift during SSR hydration
  if (!mounted) {
    return <div className="w-[52px] h-7" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={handleToggle}
      className="group relative w-[52px] h-7 rounded-full bg-black/[0.04] dark:bg-white/[0.05] border border-[#E5E5E7]/70 dark:border-[#28282D]/70 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#6D9FEA]"
    >
      {/* Faint track icons, always present, so the switch reads at a glance */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-between px-[7px] text-[#C7C7CB] dark:text-[#48484C] transition-colors"
      >
        <SunIcon size={12} />
        <MoonIcon size={12} />
      </span>

      {/* Sliding knob carrying the active icon */}
      <span
        aria-hidden="true"
        className="absolute top-0.5 left-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#171717] dark:bg-[#F5F5F7] text-white dark:text-black shadow-[0_1px_2px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active:scale-90"
        style={{ transform: `translateX(${isDark ? 24 : 0}px)` }}
      >
        {isDark ? <MoonIcon size={13} /> : <SunIcon size={13} />}
      </span>
    </button>
  );
}
