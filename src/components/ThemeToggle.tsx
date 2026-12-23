'use client';

import { GlassButton } from '@/components/liquid-glass/glass-button';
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
    return <div className="w-10 h-8" aria-hidden="true" />;
  }

  return (
    <GlassButton
      size="sm"
      className="w-10 !px-0"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={handleToggle}
      icon={isDark ? <MoonIcon size={14} /> : <SunIcon size={14} />}
    />
  );
}
