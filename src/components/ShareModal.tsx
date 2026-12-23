'use client';

import React, { useState, useEffect } from 'react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import { profileConfig } from '@/config/profile';
import { siteConfig } from '@/config/site';
import { CopyIcon, CheckIcon } from './icons/SocialIcons';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState(siteConfig.url);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.origin);
    }
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${profileConfig.name} (${profileConfig.username})`,
          text: profileConfig.tagline,
          url: currentUrl,
        });
      } catch {
        // User cancelled or unsupported
      }
    } else {
      handleCopy();
    }
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(currentUrl)}&margin=10`;

  return (
    <GlassDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <GlassDialogContent>
        <GlassDialogTitle>Share {profileConfig.name}&apos;s Profile</GlassDialogTitle>
        <GlassDialogDescription>Scan the QR code or copy the profile link.</GlassDialogDescription>

        <div className="self-center p-3 rounded-2xl bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrCodeUrl}
            alt={`QR code for ${profileConfig.username}`}
            width={180}
            height={180}
            className="w-44 h-44 rounded-lg select-none"
          />
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-mono truncate flex-1">{currentUrl}</span>
          <GlassButton
            size="sm"
            onClick={handleCopy}
            iconPosition="start"
            icon={copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
          >
            {copied ? 'Copied' : 'Copy'}
          </GlassButton>
        </div>

        <GlassDialogFooter>
          <GlassDialogClose>Cancel</GlassDialogClose>
          <GlassDialogClose variant="solid" onClick={handleNativeShare}>
            Share
          </GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}
