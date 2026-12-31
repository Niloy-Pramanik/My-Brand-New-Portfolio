'use client';

import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS } from '@/lib/data';
import { useReveal, VIEWPORT_OFFSET } from '@/lib/animations';
import { GOLD, LIME, SALMON } from '@/lib/palette';

const BADGE_COLORS = [GOLD, LIME, SALMON];
const EASE = [0.22, 1, 0.36, 1] as const;

/** Photo wipes open from the timeline side while the picture settles back to size. */
const curtainVariants = {
  hidden: { clipPath: 'inset(0% 100% 0% 0% round 16px)' },
  visible: { clipPath: 'inset(0% 0% 0% 0% round 16px)', transition: { duration: 1, ease: EASE } },
};
const zoomVariants = {
  hidden: { scale: 1.35 },
  visible: { scale: 1, transition: { duration: 1.3, ease: EASE } },
};
const dotVariants = {
  hidden: { scale: 0 },
  visible: { scale: 1, transition: { duration: 0.5, ease: EASE } },
};

export function AchievementsTimeline() {
  const { revealVariants } = useReveal();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 60%'] });

  return (
    <div ref={ref} className="flex flex-col relative before:absolute before:inset-y-0 before:left-[19px] before:w-[2px] before:bg-white/10 -ml-3.5 md:ml-0">
      {/* Draws down the track in step with the scroll */}
      <motion.span aria-hidden="true" style={{ scaleY: scrollYProgress }} className="scrub absolute inset-y-0 left-[19px] w-[2px] bg-sawad-accent origin-top" />
      {ACHIEVEMENTS.map((item, index) => (
        <motion.div
          key={item.id}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_OFFSET}
          className="relative pl-12 md:pl-16 py-8 first:pt-0 last:pb-0"
        >
          {/* Timeline Dot */}
          <motion.div variants={dotVariants} className="absolute left-[13px] top-9 md:top-10 w-[14px] h-[14px] rounded-full ring-4 ring-sawad-bg" style={{ backgroundColor: BADGE_COLORS[index % BADGE_COLORS.length] }} />

          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-5 md:gap-8 items-center">
            {/* Image Thumbnail */}
            <motion.div variants={curtainVariants} className="scrub relative w-full aspect-video overflow-hidden">
              <motion.div variants={zoomVariants} className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1280px) 380px, 90vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div variants={revealVariants} className="flex flex-col">
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="px-3 py-1 text-xs font-bold text-[#1a1a2e] rounded-full" style={{ backgroundColor: BADGE_COLORS[index % BADGE_COLORS.length] }}>
                  {item.badge}
                </span>
              </div>
              <h3 className="font-display font-extrabold text-2xl md:text-3xl leading-none text-sawad-text tracking-tight mb-3">
                {item.title}
              </h3>
              <p className="text-sawad-muted-strong leading-relaxed">
                {item.description}
              </p>
              {item.certificateImage && (
                <a
                  href={item.certificateImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 text-sm text-sawad-accent hover:text-white transition-colors"
                >
                  View Award Certificate
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {item.title.includes('FYDP') && (
                <Link href="/research" className="inline-flex items-center gap-2 mt-4 text-sm text-sawad-accent hover:text-white transition-colors">
                  Related research <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
