'use client';

import { motion } from 'framer-motion';
import { PROFILE } from '@/lib/data';
import { maskVariants, useReveal } from '@/lib/animations';
import { Download } from 'lucide-react';

export function Hero() {
  const { revealVariants, containerVariants } = useReveal();

  return (
    <motion.section 
      className="pt-8 md:pt-12 max-md:text-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h1 className="mb-6 text-[clamp(3rem,8vw,6.5rem)]">
        <span className="block overflow-clip">
          <motion.span variants={maskVariants} className="heading-primary block min-[360px]:tracking-[-0.025em]!">{PROFILE.heroLines[0]}</motion.span>
        </span>
        <span className="block overflow-clip">
          <motion.span variants={maskVariants} className="heading-ghost block min-[360px]:tracking-[-0.025em]!">{PROFILE.heroLines[1]}</motion.span>
        </span>
      </h1>

      <motion.p
        variants={revealVariants}
        className="text-sawad-muted text-base md:text-lg max-w-lg max-md:mx-auto max-md:text-pretty leading-relaxed mb-8"
      >
        {PROFILE.tagline}
      </motion.p>

      <motion.figure variants={revealVariants} className="mb-10 flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4">
        <svg viewBox="0 0 30 24" aria-hidden="true" className="w-7 md:w-8 h-auto shrink-0 fill-sawad-accent md:mt-0.5">
          <path d="M0 24V13C0 5.5 4.2 1 12 0v5.6C8.6 6.4 7 8.3 7 11h5v13zM18 24V13C18 5.5 22.2 1 30 0v5.6C26.6 6.4 25 8.3 25 11h5v13z" />
        </svg>
        <div>
          <blockquote className="font-display font-extrabold text-[1.375rem] md:text-[1.75rem] leading-[1.1] tracking-[-0.03em] text-white">
            Stay hungry, stay foolish.
          </blockquote>
          <figcaption className="text-sm text-sawad-muted-strong mt-2">Steve Jobs</figcaption>
        </div>
      </motion.figure>

      <motion.div variants={revealVariants}>
        <a
          href={PROFILE.cvUrl || '#'}
          download
          className="inline-flex items-center gap-2 px-6 py-3 bg-sawad-accent text-white rounded-full font-medium hover:bg-sawad-accent/90 transition-colors"
        >
          <Download size={18} />
          <span>Download CV</span>
        </a>
      </motion.div>
    </motion.section>
  );
}
