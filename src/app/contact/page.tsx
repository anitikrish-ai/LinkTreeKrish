'use client';

import { GlassButton } from '@/components/liquid-glass/glass-button';
import { GlassCard } from '@/components/liquid-glass/glass-card';
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { profileConfig } from '@/config/profile';
import { socialLinks } from '@/config/socials';
import { ArrowUpRightIcon, CopyIcon, CheckIcon } from '@/components/icons/SocialIcons';

export default function ContactPage() {
  const email = profileConfig.email;
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen glass-backdrop text-[#171717] dark:text-[#F5F5F7] px-4 py-12 sm:py-16 transition-colors duration-200">
      <main className="w-full max-w-2xl mx-auto flex flex-col gap-8 text-left">
        {/* Navigation Back */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#777777] dark:text-[#8E8E93] hover:text-[#171717] dark:hover:text-[#F5F5F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D9FEA] rounded"
          >
            ← Back to {profileConfig.name}&apos;s Portfolio
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="border-b border-neutral-200 dark:border-neutral-800 pb-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400">
              Open for Opportunities
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Let&apos;s Build Something Memorable
          </h1>
          <p className="text-xs sm:text-sm text-[#777777] dark:text-[#8E8E93] mt-2 leading-relaxed">
            Whether you have a software development role, open-source proposal, UI/UX motion requirement, or AI experimentation inquiry — reach out directly.
          </p>
        </motion.div>

        {/* Primary Contact Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
        >
      <GlassCard tint={0.55} className="p-6 rounded-2xl flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#777777] dark:text-[#8E8E93]">
              Direct Inquiries
            </span>
            <h2 className="text-lg font-semibold text-[#171717] dark:text-[#F5F5F7] mt-1">
              Direct Email
            </h2>
            <p className="text-xs text-[#777777] dark:text-[#8E8E93] mt-1">
              Response promise: inquiries reviewed within 24–48 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <GlassButton asChild material="tinted" className="bg-neutral-900 text-white dark:bg-neutral-100 dark:text-black" icon={<ArrowUpRightIcon size={14} />}>
            <a href={`mailto:${email}?subject=Project%20Collaboration`}>Compose Message</a>
          </GlassButton>

            <GlassButton
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="font-mono"
            iconPosition="start"
            icon={copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
          >
            {copied ? 'Email Copied!' : email}
          </GlassButton>
          </div>
      </GlassCard>
        </motion.div>

        {/* Social Direct Message Channels */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.15 }}
          className="flex flex-col gap-3"
        >
          <h3 className="text-xs font-mono uppercase tracking-caps text-[#777777] dark:text-[#8E8E93]">
            Verified Communication Channels
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {socialLinks.map((link) => (
              <GlassCard key={link.id} tint={0.55} className="rounded-2xl">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-[inherit] flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D9FEA]"
              >
                <div>
                  <p className="text-xs font-semibold text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#6D9FEA] transition-colors">
                    {link.name}
                  </p>
                  <p className="text-[11px] font-mono text-[#777777] dark:text-[#8E8E93]">
                    {link.handle}
                  </p>
                </div>
                <ArrowUpRightIcon size={14} className="text-neutral-400 group-hover:text-[#6D9FEA] transition-colors" />
              </a>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        {/* Return Button */}
        <div className="pt-4 pb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#777777] dark:text-[#8E8E93] hover:text-[#171717] dark:hover:text-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D9FEA] rounded"
          >
            ← Return to Portfolio Home
          </Link>
        </div>
      </main>
    </div>
  );
}
