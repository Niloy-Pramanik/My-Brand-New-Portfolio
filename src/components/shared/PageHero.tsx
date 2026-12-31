'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { maskVariants, useReveal } from '@/lib/animations';

interface PageHeroProps {
  line1: string;
  line2: string;
  description?: string;
  /** Sits under the description. */
  children?: React.ReactNode;
  /** Page-specific visual or panel that fills the right half on desktop. */
  aside?: React.ReactNode;
}

export function PageHero({ line1, line2, description, children, aside }: PageHeroProps) {
  const { revealVariants, containerVariants } = useReveal();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // The visual leaves a little slower than the text beside it.
  const drift = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <motion.header
      ref={ref}
      className={`pt-6 md:pt-10 pb-14 md:pb-20 ${aside ? 'grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 lg:items-center' : ''}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="min-w-0 max-md:text-center">
        <h1 className="text-[clamp(2rem,10vw,3.75rem)] lg:text-[clamp(3rem,4.6vw,4.25rem)]">
          <span className="block overflow-clip"><motion.span variants={maskVariants} className="heading-primary block">{line1}</motion.span></span>
          <span className="block overflow-clip"><motion.span variants={maskVariants} className="heading-ghost block">{line2}</motion.span></span>
        </h1>
        <motion.div variants={revealVariants}>
          {description && (
            <p className="text-sawad-muted-strong text-base md:text-lg max-w-lg max-md:mx-auto max-md:text-pretty leading-relaxed mt-6">{description}</p>
          )}
          {children}
        </motion.div>
      </div>
      {aside && (
        <motion.div variants={revealVariants} className="min-w-0">
          <motion.div style={{ y: drift }} className="scrub scrub-desktop">{aside}</motion.div>
        </motion.div>
      )}
    </motion.header>
  );
}
