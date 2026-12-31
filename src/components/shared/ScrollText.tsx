'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }} className="scrub">{children} </motion.span>;
}

/** Paragraphs whose words light up in reading order as they scroll through the screen. */
export function ScrollText({ paragraphs, className }: { paragraphs: string[]; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });
  const lines = paragraphs.map((text) => text.split(' '));
  const total = lines.flat().length;

  return (
    <div ref={ref} className={className}>
      {lines.map((words, line) => {
        const before = lines.slice(0, line).flat().length;
        return (
          <p key={paragraphs[line]}>
            {words.map((word, i) => {
              const start = (before + i) / total;
              return <Word key={i} progress={scrollYProgress} range={[start * 0.94, start * 0.94 + 0.06]}>{word}</Word>;
            })}
          </p>
        );
      })}
    </div>
  );
}
