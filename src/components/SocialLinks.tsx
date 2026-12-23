'use client';

import { GlassButton } from '@/components/liquid-glass/glass-button';
import { GlassCard } from '@/components/liquid-glass/glass-card';
import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { socialLinks, SocialLink } from '@/config/socials';
import {
  YouTubeIcon,
  InstagramIcon,
  GitHubIcon,
  PinterestIcon,
  ArrowUpRightIcon,
  CopyIcon,
  CheckIcon,
} from './icons/SocialIcons';

function getPlatformIcon(platform: SocialLink['platform']) {
  switch (platform) {
    case 'youtube':   return <YouTubeIcon size={20} />;
    case 'instagram': return <InstagramIcon size={20} />;
    case 'github':    return <GitHubIcon size={20} />;
    case 'pinterest': return <PinterestIcon size={20} />;
    default:          return <ArrowUpRightIcon size={20} />;
  }
}

function SocialCard({ link, index }: { link: SocialLink; index: number }) {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(link.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10px' }}
      transition={
        shouldReduceMotion
          ? { duration: 0.15 }
          : {
              type: 'spring' as const,
              stiffness: 340,
              damping: 26,
              delay: index * 0.045,
            }
      }
    >
      <GlassCard tint={0.55} className="group flex items-center w-full p-3.5 sm:p-4 rounded-2xl select-none">
        {/* The link covers the whole card; the copy button sits above it. */}
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${link.name} (${link.handle})`}
          className="absolute inset-0 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D9FEA]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        />
        {/* Left: Platform Icon + Details */}
        <div className="pointer-events-none relative flex items-center gap-3.5 min-w-0 flex-1">
          {/* Icon Box */}
          <div
            className={`flex items-center justify-center w-11 h-11 rounded-xl bg-neutral-100 dark:bg-[#1C1C1F] text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#6D9FEA] transition-colors shrink-0 ${hovered && !shouldReduceMotion ? 'icon-wiggle' : ''}`}
          >
            {getPlatformIcon(link.platform)}
          </div>

          {/* Details */}
          <div className="flex flex-col min-w-0 text-left">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#6D9FEA] transition-colors">
                {link.name}
              </span>
              <span className="text-xs font-mono text-[#777777] dark:text-[#8E8E93] truncate">
                {link.handle}
              </span>
              {link.badge && (
                <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-neutral-100 dark:bg-[#202024] text-neutral-600 dark:text-neutral-400 border border-neutral-200/60 dark:border-neutral-800">
                  {link.badge}
                </span>
              )}
            </div>
            <p className="text-xs text-[#777777] dark:text-[#8E8E93] truncate mt-0.5 max-w-sm sm:max-w-md">
              {link.description}
            </p>
          </div>
        </div>

        <div className="relative flex items-center gap-2 shrink-0 ml-3">
          <GlassButton
            size="sm"
            className="w-10 !px-0"
            onClick={handleCopyLink}
            aria-label={`Copy link for ${link.name}`}
            title="Copy URL"
            icon={copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
          />
          <span className="pointer-events-none" aria-hidden="true">
            <ArrowUpRightIcon size={16} />
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function SocialLinks() {
  return (
    <section aria-label="Official Social Channels" className="w-full flex flex-col gap-2.5">
      {/* Section Header (Link count removed per requirement) */}
      <div className="flex items-center gap-2 px-1 mb-0.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#6D9FEA]" />
        <h2 className="text-[11px] font-semibold uppercase tracking-caps text-[#777777] dark:text-[#8E8E93]">
          Connect & Channels
        </h2>
      </div>

      {/* Cards List */}
      <div className="flex flex-col gap-2.5">
        {socialLinks.map((link, i) => (
          <SocialCard key={link.id} link={link} index={i} />
        ))}
      </div>
    </section>
  );
}
