'use client';

import { useRef } from 'react';
import { motion, useMotionTemplate, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface TokenProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Word({ children, progress, range }: TokenProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }} className="scrub">{children}</motion.span>;
}

/** A phrase that also gets a marker stroke. */
function Marked({ children, progress, range }: TokenProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const width = useTransform(progress, [range[0], range[1] + 0.05], [0, 100]);
  const backgroundSize = useMotionTemplate`${width}% 100%`;
  return <motion.span style={{ opacity, backgroundSize }} className="scrub marker">{children}</motion.span>;
}

/** Words with their surrounding spaces, keeping each marked phrase in one piece. */
function tokenize(text: string, marks: string[]) {
  const parts = marks.length ? text.split(new RegExp(`(${marks.join('|')})`)) : [text];
  return parts.flatMap((part) => (marks.includes(part) ? [part] : part.match(/\s*\S+\s*|\s+/g) ?? []));
}

/** Paragraphs whose words light up in reading order as they scroll through the screen. */
export function ScrollText({ paragraphs, marks = [], className }: { paragraphs: string[]; marks?: string[]; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });
  const lines = paragraphs.map((text) => tokenize(text, marks));
  const total = lines.flat().length;

  return (
    <div ref={ref} className={className}>
      {lines.map((tokens, line) => {
        const before = lines.slice(0, line).flat().length;
        return (
          <p key={paragraphs[line]}>
            {tokens.map((token, i) => {
              const start = ((before + i) / total) * 0.94;
              const Token = marks.includes(token) ? Marked : Word;
              return <Token key={i} progress={scrollYProgress} range={[start, start + 0.06]}>{token}</Token>;
            })}
          </p>
        );
      })}
    </div>
  );
}
