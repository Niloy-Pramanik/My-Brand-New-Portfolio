'use client';

import { motion } from 'framer-motion';
import { RadioTower, Waypoints } from 'lucide-react';
import { FOCUS_AREAS } from '@/lib/data';
import { useReveal, VIEWPORT_OFFSET } from '@/lib/animations';

const CARDS = ['expertise-card-violet', 'expertise-card-gold'];
const ICONS = [Waypoints, RadioTower];

const tiltVariants = {
  hidden: { opacity: 0, rotateX: -55, y: 60 },
  visible: { opacity: 1, rotateX: 0, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export function ResearchGrid({ limit }: { limit?: number }) {
  const { containerVariants } = useReveal();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_OFFSET}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {FOCUS_AREAS.slice(0, limit).map((area, index) => {
        const Icon = ICONS[index % ICONS.length];
        return (
          <motion.div
            key={area.title}
            variants={tiltVariants}
            style={{ transformPerspective: 900 }}
            className={`${CARDS[index % CARDS.length]} origin-bottom p-6 md:p-8 min-h-[220px] flex flex-col justify-between gap-10`}
          >
            <Icon size={36} strokeWidth={1.6} aria-hidden="true" className="relative" />
            <div className="relative">
              <h3 className="font-display font-extrabold text-2xl leading-tight tracking-tight">{area.title}</h3>
              <p className="mt-2 leading-snug">{area.description}</p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
