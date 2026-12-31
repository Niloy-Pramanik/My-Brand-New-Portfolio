import { CORAL, GOLD, VIOLET } from '@/lib/palette';

const INK = '#1a1a2e';

/** Mortarboard on a stack of books. Transparent, so it sits on any card colour. */
export function GraduationArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="314 98 288 260" className={className}>
      <rect x="352" y="318" width="214" height="34" rx="7" fill={VIOLET} />
      <path d="M380 318V352M392 318V352" stroke={INK} strokeWidth="4" />
      <rect x="368" y="284" width="184" height="34" rx="7" fill={GOLD} />
      <path d="M522 284V318" stroke={INK} strokeWidth="4" />
      <rect x="360" y="250" width="196" height="34" rx="7" fill="#ffffff" />
      <path d="M400 267H470" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      <path d="M394 176V228C394 246 522 246 522 228V176Z" fill="#2c2c48" />
      <path d="M458 104L596 160L458 216L320 160Z" fill={INK} />
      <path d="M458 160L352 176V226" fill="none" stroke={CORAL} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M343 226H361L366 262H338Z" fill={CORAL} />
      <circle cx="458" cy="160" r="7" fill={CORAL} />
    </svg>
  );
}
