'use client';

import { useRef } from 'react';
import { circOut, motion, useScroll, useTransform } from 'framer-motion';

interface ScrollShiftProps {
  children: React.ReactNode;
  className?: string;
  /** Starting offsets. The element settles to its natural place as it scrolls up. */
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
  /** Keep still below 768px, for content that sits in a swipe rail there. */
  desktopOnly?: boolean;
  /** Transform-origin class. */
  origin?: string;
}

/** Ties an element's entrance to the scroll position instead of playing it once. */
export function ScrollShift({ children, className, x = 0, y = 0, rotate = 0, scale = 1, desktopOnly = false, origin = '' }: ScrollShiftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 45%'] });
  const remaining = useTransform(scrollYProgress, [0, 1], [1, 0], { ease: (t) => circOut(t) });
  const style = {
    x: useTransform(remaining, (r) => r * x),
    y: useTransform(remaining, (r) => r * y),
    rotate: useTransform(remaining, (r) => r * rotate),
    scale: useTransform(remaining, (r) => 1 - r * (1 - scale)),
  };

  return (
    <div ref={ref} className={className}>
      <motion.div style={style} className={`scrub h-full ${desktopOnly ? 'scrub-desktop' : ''} ${origin}`}>{children}</motion.div>
    </div>
  );
}
