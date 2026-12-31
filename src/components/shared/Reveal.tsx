'use client';

import { motion } from 'framer-motion';
import { VIEWPORT_OFFSET } from '@/lib/animations';

const FROM = {
  up: { y: 36 },
  left: { x: -70 },
  right: { x: 70 },
  tilt: { y: 60, rotateX: -40 },
  zoom: { scale: 0.86 },
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'li';
  from?: keyof typeof FROM;
  /** Seconds. Use small steps between neighbours to make a list cascade. */
  delay?: number;
}

/** Plays an entrance once, when the element scrolls into view. */
export function Reveal({ children, className, as = 'div', from = 'up', delay = 0 }: RevealProps) {
  const Tag = motion[as];

  return (
    <Tag
      initial={{ opacity: 0, ...FROM[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotateX: 0, scale: 1 }}
      viewport={VIEWPORT_OFFSET}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
      style={from === 'tilt' ? { transformPerspective: 1000, transformOrigin: 'bottom' } : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}

/** Hairline that draws itself from the left. The parent needs `relative`. */
export function DrawLine({ className = 'top-0' }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_OFFSET}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-x-0 h-px bg-white/15 origin-left ${className}`}
    />
  );
}
