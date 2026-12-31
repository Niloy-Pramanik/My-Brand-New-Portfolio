'use client';

import { useRef } from 'react';
import { Sticker, STICKERS } from '@/components/home/stickers';

/** Pointer travel, in pixels on either axis, between two stickers. */
const STEP = 100;

const KEYFRAMES = (tilt: number): Keyframe[] => [
  { opacity: 0, transform: `translate(-50%, -50%) rotate(${tilt}deg) scale(0.5)`, easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)' },
  { opacity: 1, transform: `translate(-50%, -50%) rotate(${tilt}deg) scale(1)`, offset: 0.4, easing: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)' },
  { opacity: 0, transform: `translate(-50%, calc(-50% + 8rem)) rotate(${tilt}deg) scale(1)` },
];

/** Leaves a trail of stickers behind the mouse. On touch screens each tap drops one. */
export function StickerTrail({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const next = useRef(0);

  const drop = (event: React.PointerEvent) => {
    if (!layer.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = layer.current.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const from = last.current;
    if (event.type === 'pointermove' && from && Math.abs(from.x - x) <= STEP && Math.abs(from.y - y) <= STEP) return;
    last.current = { x, y };

    // Stickers are reused in turn, so the page never grows however long someone plays.
    const item = layer.current.children[next.current] as HTMLElement;
    next.current = (next.current + 1) % STICKERS.length;
    item.getAnimations().forEach((animation) => animation.cancel());
    item.style.left = `${x}px`;
    item.style.top = `${y}px`;
    item.animate(KEYFRAMES(Math.random() * 16 - 8), { duration: 820 });
  };

  return (
    <div
      className={`relative isolate ${className}`}
      onPointerMove={(event) => event.pointerType === 'mouse' && drop(event)}
      onPointerDown={(event) => event.pointerType !== 'mouse' && drop(event)}
      onPointerLeave={() => { last.current = null; }}
    >
      <div ref={layer} aria-hidden="true" className="sticker-layer">
        {STICKERS.map((name) => <span key={name}><Sticker name={name} /></span>)}
      </div>
      {children}
    </div>
  );
}
