'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { maskVariants, VIEWPORT_OFFSET } from '@/lib/animations';

/** Two-tone h2: the first line rises out of a mask, the ghost line glides in with the scroll. */
export function HeadingLines({ line1, line2, className }: { line1: string; line2: string; className: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 40%'] });
  const x = useTransform(scrollYProgress, [0, 1], ['30%', '0%']);

  return (
    <motion.h2 ref={ref} initial="hidden" whileInView="visible" viewport={VIEWPORT_OFFSET} className={`overflow-x-clip max-md:text-center ${className}`}>
      <span className="block overflow-clip">
        <motion.span variants={maskVariants} className="heading-primary block">{line1}</motion.span>
      </span>
      <motion.span style={{ x }} className="scrub heading-ghost block">{line2}</motion.span>
    </motion.h2>
  );
}
