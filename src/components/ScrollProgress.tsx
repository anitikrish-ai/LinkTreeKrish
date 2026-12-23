'use client';

import React from 'react';
import { motion, useScroll } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-neutral-900 dark:bg-neutral-100"
      style={{ scaleX: scrollYProgress, opacity: scrollYProgress }}
    />
  );
}

