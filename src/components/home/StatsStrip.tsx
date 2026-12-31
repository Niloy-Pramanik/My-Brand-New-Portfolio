'use client';

import { motion } from 'framer-motion';
import { STATS } from '@/lib/data';
import { maskVariants, useReveal, VIEWPORT_OFFSET } from '@/lib/animations';

export function StatsStrip() {
  const { revealVariants, containerVariants } = useReveal();

  return (
    <motion.section
      className="py-8 grid grid-cols-3 sm:flex max-md:justify-center max-md:text-center divide-x divide-white/15"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_OFFSET}
    >
      {STATS.map((stat) => (
        <div key={stat.label} className="px-2 sm:px-8 md:first:pl-0">
          <p className="font-display font-black text-4xl md:text-5xl leading-none tracking-tightest text-white overflow-clip">
            <motion.span variants={maskVariants} className="block">{stat.value}{stat.suffix}</motion.span>
          </p>
          <motion.p variants={revealVariants} className="text-xs sm:text-sm text-sawad-muted-strong mt-2">
            {stat.label}
          </motion.p>
        </div>
      ))}
    </motion.section>
  );
}
