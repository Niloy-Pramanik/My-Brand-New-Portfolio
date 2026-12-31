'use client';

import { motion } from 'framer-motion';
import { CAREER_INTERESTS } from '@/lib/data';
import { useReveal, VIEWPORT_OFFSET } from '@/lib/animations';

export function CareerInterests() {
  const { revealVariants, containerVariants } = useReveal();

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={VIEWPORT_OFFSET} className="mt-10">
      <motion.h3 variants={revealVariants} className="font-display font-bold text-xl mb-4">Career Interests</motion.h3>
      <ul className="flex flex-wrap gap-2">
        {CAREER_INTERESTS.map((interest) => (
          <motion.li key={interest} variants={revealVariants} className="px-4 py-2 text-sm rounded-full bg-white/8 text-white/80">{interest}</motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
