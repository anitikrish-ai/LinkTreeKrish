'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { profileConfig } from '@/config/profile';
import { liquidGlass } from '@/lib/liquidGlass';

export function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const nav = navRef.current;
    if (!nav) return;

    const height = nav.offsetHeight;
    const instance = liquidGlass(nav, {
      scale: -Math.min(height * 0.62, height * 0.9), // a bit stronger bulge for a more visible bend
      chroma: 6, // rainbow/chromatic-aberration fringe at the edges
      border: 0.15,
      mapBlur: 8, // slightly smoother edge curvature now that scale is a bit higher
      blur: 1, // minimal backdrop blur — almost all of the glass look comes from the refraction itself
      saturate: 1.3,
      radius: height / 2, // the nav is a pill (rounded-full)
      fallbackBlur: 8, // Safari/Firefox fallback (no refraction there, so this carries the whole look)
    });

    return () => instance.destroy();
  }, []);

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 select-none pointer-events-none">
      <div
        ref={navRef}
        className="nav-glass max-w-2xl mx-auto flex items-center justify-between p-1.5 rounded-full bg-white/75 dark:bg-[#141416]/80 border border-[#E5E5E7]/80 dark:border-[#242427]/80 shadow-apple-sm pointer-events-auto transition-colors"
      >
        {/* Left: Brand Monogram / Name */}
        <Link
          href="/"
          className="relative z-[1] flex items-center gap-2 pl-2 pr-3 py-1 rounded-full hover:bg-neutral-100 dark:hover:bg-[#1C1C20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D9FEA]"
          aria-label={`${profileConfig.name} Home`}
        >
          <span className="w-6 h-6 rounded-full bg-[#171717] dark:bg-[#F5F5F7] text-white dark:text-black flex items-center justify-center font-bold text-xs">
            {profileConfig.monogram}
          </span>
          <span className="text-xs font-semibold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
            {profileConfig.name}
          </span>
        </Link>

        {/* Center: Anchor Navigation (Hidden on small mobile, visible sm+) */}
        <nav aria-label="Page Navigation" className="relative z-[1] hidden sm:flex items-center gap-1 text-xs font-medium text-[#777777] dark:text-[#8E8E93]">
          <a
            href="#channels"
            className="px-2.5 py-1 rounded-md hover:text-[#171717] dark:hover:text-[#F5F5F7] hover:bg-neutral-100 dark:hover:bg-[#1C1C20] transition-colors"
          >
            Channels
          </a>
          <a
            href="#projects"
            className="px-2.5 py-1 rounded-md hover:text-[#171717] dark:hover:text-[#F5F5F7] hover:bg-neutral-100 dark:hover:bg-[#1C1C20] transition-colors"
          >
            Projects
          </a>
          <a
            href="#what-i-do"
            className="px-2.5 py-1 rounded-md hover:text-[#171717] dark:hover:text-[#F5F5F7] hover:bg-neutral-100 dark:hover:bg-[#1C1C20] transition-colors"
          >
            Expertise
          </a>
          <a
            href="#about"
            className="px-2.5 py-1 rounded-md hover:text-[#171717] dark:hover:text-[#F5F5F7] hover:bg-neutral-100 dark:hover:bg-[#1C1C20] transition-colors"
          >
            About
          </a>
          <a
            href="#contact"
            className="px-2.5 py-1 rounded-md hover:text-[#171717] dark:hover:text-[#F5F5F7] hover:bg-neutral-100 dark:hover:bg-[#1C1C20] transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Right: Theme Toggle */}
        <div className="relative z-[1] flex items-center gap-1.5">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

