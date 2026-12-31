'use client';

import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import type { Trimester } from '@/lib/trimesters';

const LOW = 1.9;
const HIGH = 4;
const CGPA_OPACITY = 0.5;

const top = (value: number) => ((HIGH - value) / (HIGH - LOW)) * 100;
const show = (value: number, approx?: boolean) => `${approx ? '~' : ''}${value.toFixed(2)}`;

interface JourneyChartProps {
  value: string;
  label: string;
  trimesters: Trimester[];
}

/** GPA and CGPA by trimester. The lines draw with the scroll; hover, tap or arrow keys pick a trimester. */
export function JourneyChart({ value, label, trimesters }: JourneyChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });
  const hidden = useTransform(scrollYProgress, [0, 1], [96, 0]);
  const clipPath = useMotionTemplate`inset(-24px calc(${hidden}% - 24px) -24px -24px)`;

  const last = trimesters.length - 1;
  const [active, setActive] = useState(last);
  const now = trimesters[active];
  const left = (index: number) => (index / last) * 100;
  const points = (key: 'gpa' | 'cgpa') => trimesters.map((term, index) => `${left(index)},${top(term[key])}`).join(' ');

  const pick = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.round(((event.clientX - box.left) / box.width) * last);
    setActive(Math.min(last, Math.max(0, index)));
  };
  const step = (event: React.KeyboardEvent) => {
    const next = { ArrowLeft: active - 1, ArrowDown: active - 1, ArrowRight: active + 1, ArrowUp: active + 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(Math.min(last, Math.max(0, next)));
  };

  return (
    <div ref={ref}>
      <div className="flex items-start justify-between gap-4">
        <p className="shrink-0">
          <span className="block font-display font-black text-5xl leading-none tracking-[-0.04em]">{value}</span>
          <span className="block text-sm font-semibold mt-1">{label}</span>
        </p>
        <div className="w-[6.75rem] text-[13px] leading-tight font-semibold tabular-nums">
          <p>{now.term}</p>
          {(['gpa', 'cgpa'] as const).map((key) => (
            <p key={key} className="flex items-center gap-1.5 mt-1">
              <span aria-hidden="true" className="w-3 h-[3px] rounded-full bg-current" style={{ opacity: key === 'cgpa' ? CGPA_OPACITY : 1 }} />
              {key.toUpperCase()}
              <span className="ml-auto">{show(now[key], key === 'gpa' && now.approx)}</span>
            </p>
          ))}
        </div>
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label="GPA by trimester"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active}
        aria-valuetext={`${now.term}: GPA ${now.approx ? 'about ' : ''}${now.gpa.toFixed(2)}, CGPA ${now.cgpa.toFixed(2)}`}
        onPointerDown={pick}
        onPointerMove={pick}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setActive(last)}
        onKeyDown={step}
        className="relative mt-8 mx-1.5 h-28 touch-pan-y cursor-crosshair select-none"
      >
        <motion.div aria-hidden="true" className="scrub absolute inset-0" style={{ clipPath }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={points('cgpa')} strokeWidth="2" opacity={CGPA_OPACITY} vectorEffect="non-scaling-stroke" />
            <polyline points={points('gpa')} strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          {trimesters.map((term, index) => (
            <span
              key={term.term}
              className={`absolute -translate-1/2 rounded-full border-[#0f0f1c] transition-[width,height,background-color] duration-200 ${index === active ? 'w-3.5 h-3.5 border-[3px] bg-white' : 'w-2 h-2 border-4 bg-[#0f0f1c]'}`}
              style={{ left: `${left(index)}%`, top: `${top(term.gpa)}%` }}
            />
          ))}
          {trimesters.map((term, index) => term.tag && (
            <span
              key={term.term}
              className={`absolute text-xs leading-none font-bold tabular-nums ${index === 0 ? '-translate-x-1.5' : index === last ? '-translate-x-[calc(100%-0.375rem)]' : '-translate-x-1/2'} ${term.tag === 'above' ? '-mt-[1.375rem]' : 'mt-2.5'}`}
              style={{ left: `${left(index)}%`, top: `${top(term.gpa)}%` }}
            >
              {term.gpa.toFixed(2)}
            </span>
          ))}
        </motion.div>
      </div>

      <div aria-hidden="true" className="relative mt-7 mx-1.5 h-6 border-t border-current/25 text-xs font-medium tabular-nums">
        {trimesters.map((term, index) => term.term.startsWith('Spring') && (
          <span key={term.term} className="absolute top-1.5 -translate-x-1/2" style={{ left: `${left(index)}%` }}>{term.term.slice(-4)}</span>
        ))}
      </div>
    </div>
  );
}
