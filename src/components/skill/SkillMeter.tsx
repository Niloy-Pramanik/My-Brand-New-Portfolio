'use client';

import { motion } from 'framer-motion';

/** Level bar that fills the first time it scrolls into view. */
export function SkillMeter({ name, level }: { name: string; level: number }) {
  return (
    <div role="meter" aria-label={`${name} level`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={level} className="h-1.5 rounded-full bg-[#0f0f1c]/15 overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-[#0f0f1c] origin-left"
        style={{ width: `${level}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      />
    </div>
  );
}
