'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';

const ZONES = {
  /** Middle third of the screen, for cards. */
  card: '-35% -30% -35% -30%',
  /** A line across the middle, so one row at a time lights up. */
  row: '-49.5% 0px -49.5% 0px',
} as const;

interface LiveProps {
  zone?: keyof typeof ZONES;
  className?: string;
  children: React.ReactNode;
}

/** Switches `--on` in window.css: on hover with a mouse, on reaching mid-screen with touch. */
export function Live({ zone = 'card', className = '', children }: LiveProps) {
  const ref = useRef<HTMLDivElement>(null);
  const centred = useInView(ref, { margin: ZONES[zone] });
  return <div ref={ref} data-live={centred || undefined} className={`group live ${className}`}>{children}</div>;
}
