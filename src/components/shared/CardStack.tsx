'use client';

import { Children, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

function StackItem({ children, index, count, progress }: { children: React.ReactNode; index: number; count: number; progress: MotionValue<number> }) {
  // Starts shrinking when the next card begins to slide over it.
  const scale = useTransform(progress, [Math.min(index / (count - 1 || 1), 0.99), 1], [1, 1 - (count - 1 - index) * 0.045]);

  return (
    <li className="stack-item @container" style={{ '--i': index } as React.CSSProperties}>
      <motion.div style={{ scale }} className="scrub origin-top">{children}</motion.div>
    </li>
  );
}

/** Full-width cards that pin near the top and pile up as the page scrolls. */
export function CardStack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 12%', 'end 62%'] });
  const cards = Children.toArray(children);

  return (
    <ol ref={ref} className="flex flex-col gap-6 md:gap-10">
      {cards.map((card, index) => (
        <StackItem key={index} index={index} count={cards.length} progress={scrollYProgress}>{card}</StackItem>
      ))}
    </ol>
  );
}
