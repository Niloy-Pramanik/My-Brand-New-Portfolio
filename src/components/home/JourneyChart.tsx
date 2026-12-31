'use client';

import { useRef } from 'react';
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';

/** Heights only, 0 at the top and 100 at the bottom: the graph shows the climb, not the grades. */
const GPA = [83, 50, 48, 95, 65, 75, 30, 0, 12, 0, 48, 25];
const CGPA = [53, 51, 50, 63, 64, 66, 60, 52, 48, 42, 43, 41];
/** Every third trimester, starting with the second, opens a new year. */
const YEARS = [2023, 2024, 2025, 2026];

const LAST = GPA.length - 1;
const left = (index: number) => (index / LAST) * 100;
const points = (heights: number[]) => heights.map((height, index) => `${left(index)},${height}`).join(' ');

/** The result above a graph of every trimester. The lines draw with the scroll. */
export function JourneyChart({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });
  const hidden = useTransform(scrollYProgress, [0, 1], [96, 0]);
  const clipPath = useMotionTemplate`inset(-12px calc(${hidden}% - 12px) -12px -12px)`;

  return (
    <div ref={ref}>
      <div className="flex items-start justify-between gap-4">
        <p className="shrink-0">
          <span className="block font-display font-black text-5xl leading-none tracking-[-0.04em]">{value}</span>
          <span className="block text-sm font-semibold mt-1">{label}</span>
        </p>
        <ul aria-hidden="true" className="flex gap-3 pt-1 text-[13px] leading-none font-semibold">
          <li className="flex items-center gap-1.5"><span className="w-2 h-2 rotate-45 bg-current" />GPA</li>
          <li className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-white" />CGPA</li>
        </ul>
      </div>

      <div role="img" aria-label="Line graph of my GPA and CGPA from 2022 to 2026: uneven at first, then a strong climb." className="mx-1.5">
        <motion.div className="scrub relative mt-6 h-28" style={{ clipPath }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={points(CGPA)} stroke="#ffffff" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <polyline points={points(GPA)} stroke="currentColor" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {CGPA.map((height, index) => (
            <span key={index} className="absolute w-2 h-2 -translate-1/2 rounded-full bg-white" style={{ left: `${left(index)}%`, top: `${height}%` }} />
          ))}
          {GPA.map((height, index) => (
            <span key={index} className="absolute w-2.5 h-2.5 -translate-1/2 rotate-45 bg-[#0f0f1c]" style={{ left: `${left(index)}%`, top: `${height}%` }} />
          ))}
        </motion.div>
        <div className="relative mt-4 h-6 border-t border-current/25 text-xs font-medium tabular-nums">
          {YEARS.map((year, index) => (
            <span key={year} className="absolute top-1.5 -translate-x-1/2" style={{ left: `${left(index * 3 + 1)}%` }}>{year}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
