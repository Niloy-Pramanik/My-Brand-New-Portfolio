'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CLIMB = 'M10 128C34 118 44 150 66 146S92 112 112 124s26 34 46 24 22-44 46-50 34 10 54-4 28-54 58-66';

/** The result beside a line that starts uneven, then climbs with the scroll. Not a chart: no data behind it. */
export function JourneyLine({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const pathLength = useTransform(scrollYProgress, [0, 0.9], [0.02, 1]);
  const flag = useTransform(scrollYProgress, [0.82, 1], [0, 1]);

  return (
    <div ref={ref} className="flex items-center justify-between gap-5">
      <p className="shrink-0">
        <span className="block font-display font-black text-5xl leading-none tracking-[-0.04em]">{value}</span>
        <span className="block text-sm font-semibold mt-1">{label}</span>
      </p>
      <svg viewBox="0 10 334 150" aria-hidden="true" className="min-w-0 w-[52%] max-w-52 h-auto overflow-visible" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d={CLIMB} opacity="0.16" />
        <motion.path d={CLIMB} style={{ pathLength }} />
        <circle cx="10" cy="128" r="12" fill="currentColor" stroke="none" />
        <motion.circle cx="316" cy="28" r="17" fill="#ffffff" style={{ scale: flag }} className="scrub" />
      </svg>
    </div>
  );
}
