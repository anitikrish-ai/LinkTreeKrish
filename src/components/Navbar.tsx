'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { profileConfig } from '@/config/profile';
import { GlassCard } from '@/components/liquid-glass/glass-card';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';

const sections = [
  { value: 'channels', label: 'Channels' },
  { value: 'projects', label: 'Projects' },
  { value: 'what-i-do', label: 'Expertise' },
  { value: 'about', label: 'About' },
  { value: 'contact', label: 'Contact' },
] as const;

type Section = (typeof sections)[number]['value'];

export function Navbar() {
  const [active, setActive] = useState<Section | null>(null);
  const [compact, setCompact] = useState(false);

  // Follow the scroll: shrink the bar and move the lens to the section on screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setCompact(window.scrollY > 40);
      let current: Section | null = null;
      for (const { value } of sections) {
        const el = document.getElementById(value);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = value;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? 'contact' : current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // A click on a real anchor lets the smooth scroller handle the movement.
  const go = (value: Section) => {
    setActive(value);
    document.getElementById(`nav-${value}`)?.click();
  };

  const tabs = (size: 'sm' | 'md') => (
    <GlassTabs
      aria-label="Page sections"
      size={size}
      value={active}
      onValueChange={go}
      options={sections}
      className={size === 'sm' ? '[&_[role=radio]]:!px-2.5' : ''}
    />
  );

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-40 px-4 select-none pointer-events-none">
        <div
          className={`mx-auto transition-[max-width] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${compact ? 'max-w-xl' : 'max-w-2xl'}`}
        >
          <GlassCard blur={4} tint={0.45} className="flex items-center justify-between p-1.5 rounded-full pointer-events-auto">
            <Link
              href="/"
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D9FEA]"
              aria-label={`${profileConfig.name} Home`}
            >
              <span className="w-6 h-6 rounded-full bg-[#171717] dark:bg-[#F5F5F7] text-white dark:text-black flex items-center justify-center font-bold text-xs">
                {profileConfig.monogram}
              </span>
              <span className="text-xs font-semibold tracking-tight">{profileConfig.name}</span>
            </Link>

            <div className="hidden sm:block">{tabs('sm')}</div>

            <ThemeToggle />
          </GlassCard>
        </div>
      </header>

      {/* Phones get the sections as a bottom bar. */}
      <nav aria-label="Page Navigation" className="sm:hidden fixed bottom-3 inset-x-0 z-40 flex justify-center px-2 pointer-events-none">
        <GlassCard blur={6} tint={0.6} className="rounded-full pointer-events-auto">
          {tabs('sm')}
        </GlassCard>
      </nav>

      {sections.map(({ value }) => (
        <a key={value} id={`nav-${value}`} href={`#${value}`} className="hidden" tabIndex={-1} aria-hidden="true" />
      ))}
    </>
  );
}
