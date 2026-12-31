'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { VIEWPORT_OFFSET } from '@/lib/animations';

const TANGLE = 'M8 60C50 60 58 14 104 18s26 84 76 80 22-92 74-82-6 92-62 82S120 8 172 12s64 70 122 48';
const STRAIGHT = 'M14 60H298';

/** A line that draws itself: knotted for the problem, straight for the solution. */
function Thread({ solved }: { solved: boolean }) {
  return (
    <svg viewBox="0 0 320 116" aria-hidden="true" className="w-full max-w-sm h-auto" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <motion.path
        d={solved ? STRAIGHT : TANGLE}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_OFFSET}
        transition={{ duration: solved ? 0.9 : 2, ease: 'easeInOut', delay: solved ? 0.5 : 0.2 }}
      />
      {solved ? (
        <>
          {[14, 109, 204].map((x) => <circle key={x} cx={x} cy="60" r="10" fill="currentColor" stroke="none" />)}
          <path d="M282 42l18 18-18 18" />
        </>
      ) : <circle cx="8" cy="60" r="8" fill="currentColor" stroke="none" />}
    </svg>
  );
}

export function ProblemSolution({ problem, solution }: { problem: string; solution: string }) {
  return (
    <div className="relative grid xl:grid-cols-2 gap-3">
      <motion.div
        initial={{ opacity: 0, x: -60, rotate: -3 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={VIEWPORT_OFFSET}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[2rem] bg-sawad-card-dark p-6 pb-12 md:p-9 xl:pr-12 flex flex-col"
      >
        <div className="text-sawad-muted"><Thread solved={false} /></div>
        <h3 className="font-display font-extrabold text-3xl md:text-4xl leading-none tracking-[-0.03em] mt-8">Problem</h3>
        <p className="text-sawad-muted-strong md:text-lg leading-relaxed mt-4">{problem}</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 60, rotate: 3 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={VIEWPORT_OFFSET}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
        className="tone rounded-[2rem] p-6 pt-12 md:p-9 xl:pl-12 flex flex-col"
      >
        <Thread solved />
        <h3 className="font-display font-extrabold text-3xl md:text-4xl leading-none tracking-[-0.03em] mt-8">Solution</h3>
        <p className="font-medium md:text-lg leading-relaxed mt-4">{solution}</p>
      </motion.div>
      <span aria-hidden="true" className="thread-link"><ArrowRight size={24} strokeWidth={2.4} /></span>
    </div>
  );
}
