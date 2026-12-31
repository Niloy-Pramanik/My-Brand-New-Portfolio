'use client';

import { motion } from 'framer-motion';
import { CAREER_INTERESTS } from '@/lib/data';
import { useReveal, VIEWPORT_OFFSET } from '@/lib/animations';
import { GOLD, LIME, SALMON, VIOLET } from '@/lib/palette';

const COLORS = [LIME, SALMON, '#ffffff', VIOLET, GOLD];
const TILTS = [-3, 2, -1.5, 3, -2];

export function CareerInterests() {
  const { revealVariants, containerVariants } = useReveal();

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={VIEWPORT_OFFSET} className="mt-7 max-md:text-center">
      <motion.h3 variants={revealVariants} className="font-display font-extrabold text-xl leading-none tracking-tight mb-4">Career Interests</motion.h3>
      <ul className="flex flex-wrap max-md:justify-center gap-x-2 gap-y-2.5">
        {CAREER_INTERESTS.map((interest, index) => (
          <motion.li key={interest} variants={revealVariants}>
            <span
              className="interest block px-3.5 py-2 rounded-full font-display font-bold text-sm leading-tight tracking-tight text-[#0f0f1c]"
              style={{ backgroundColor: COLORS[index % COLORS.length], '--tilt': `${TILTS[index % TILTS.length]}deg` } as React.CSSProperties}
            >
              {interest}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
