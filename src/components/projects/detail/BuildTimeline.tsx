'use client';

import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { VIEWPORT_OFFSET } from '@/lib/animations';

/** Build notes along a line that fills with the project's colour as they are read. */
export function BuildTimeline({ children }: { children: React.ReactNode[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] });

  return (
    <ul ref={ref} className="relative grid gap-9 md:gap-14 pl-11 md:pl-20">
      <span aria-hidden="true" className="absolute left-[11px] md:left-[17px] top-3 bottom-3 w-0.5 bg-white/12" />
      <motion.span aria-hidden="true" style={{ scaleY: scrollYProgress }} className="scrub absolute left-[11px] md:left-[17px] top-3 bottom-3 w-0.5 origin-top bg-(--accent)" />
      {children.map((child, index) => (
        <motion.li
          key={index}
          initial="off"
          whileInView="on"
          viewport={{ once: true, margin: '0px 0px -35% 0px' }}
          className="relative"
        >
          <motion.span
            aria-hidden="true"
            variants={{ off: { scale: 0.4 }, on: { scale: 1 } }}
            transition={{ type: 'spring', stiffness: 380, damping: 16 }}
            className="absolute -left-11 md:-left-20 top-1 w-6 h-6 md:w-9 md:h-9 rounded-[34%] bg-(--accent) border-[5px] md:border-8 border-sawad-bg outline-2 -outline-offset-1 outline-(--accent)"
          />
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_OFFSET}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-[1.375rem] leading-[1.65] text-sawad-muted-strong text-pretty max-w-3xl"
          >
            {child}
          </motion.div>
        </motion.li>
      ))}
    </ul>
  );
}
