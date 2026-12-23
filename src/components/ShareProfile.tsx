'use client';

import { GlassButton } from '@/components/liquid-glass/glass-button';
import React, { useState, useEffect } from 'react';
import { ShareModal } from './ShareModal';

export function ShareProfile() {
  const [modalOpen, setModalOpen] = useState(false);

  // Keyboard shortcut: Press 'S' to open share modal (when not focused on input)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 's' &&
        !['input', 'textarea'].includes((e.target as HTMLElement)?.tagName?.toLowerCase()) &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        setModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <div className="flex flex-col items-center justify-center my-4 select-none">
        <GlassButton
          onClick={() => setModalOpen(true)}
          aria-label="Open profile share dialog (Press S)"
          iconPosition="start"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
          }
        >
          Share Profile &amp; QR
        </GlassButton>
      </div>

      <ShareModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
