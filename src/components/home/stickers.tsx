import { CORAL, GOLD, LIME, SALMON, VIOLET } from '@/lib/palette';

const INK = '#0f0f1c';

/** Drawn on a 100 by 100 board; the outline comes from the parent svg. */
const DRAWINGS: Record<string, React.ReactNode> = {
  code: (
    <>
      <rect x="6" y="16" width="88" height="68" rx="9" fill={VIOLET} />
      <path d="M6 34V25A9 9 0 0 1 15 16H85A9 9 0 0 1 94 25V34Z" fill="#ffffff" />
      <path d="M17 25H17.1M27 25H27.1M37 25H37.1" strokeWidth="6" />
      <path d="M36 47L24 59L36 71M64 47L76 59L64 71M55 44L45 74" stroke="#ffffff" strokeWidth="5" />
    </>
  ),
  mail: (
    <>
      <path d="M10 44L50 14L90 44V84H10Z" fill="#c98f12" />
      <path d="M22 24H78V66H22Z" fill="#ffffff" />
      <path d="M32 35H68M32 45H68" />
      <path d="M10 44L50 68L90 44V80A6 6 0 0 1 84 86H16A6 6 0 0 1 10 80Z" fill={GOLD} />
      <path d="M12 84L40 62M88 84L60 62" />
    </>
  ),
  database: (
    <>
      <path d="M16 22V78C16 86 31 92 50 92S84 86 84 78V22" fill={SALMON} />
      <ellipse cx="50" cy="22" rx="34" ry="13" fill="#ffffff" />
      <path d="M16 41C16 49 31 55 50 55S84 49 84 41M16 60C16 68 31 74 50 74S84 68 84 60" />
      <path d="M70 47H70.1M70 66H70.1M70 84H70.1" strokeWidth="7" />
    </>
  ),
  cursor: <path d="M20 10L84 48L56 56L72 84L57 92L42 64L22 84Z" fill="#ffffff" />,
  robot: (
    <>
      <path d="M50 22V10M8 48V64M92 48V64" strokeWidth="5" />
      <circle cx="50" cy="10" r="6" fill={CORAL} />
      <rect x="16" y="22" width="68" height="60" rx="16" fill={LIME} />
      <rect x="26" y="36" width="48" height="24" rx="12" fill={INK} />
      <path d="M39 48H39.1M61 48H61.1" stroke="#ffffff" strokeWidth="9" />
      <path d="M40 71H60" strokeWidth="4" />
    </>
  ),
  coffee: (
    <>
      <path d="M72 46H80A12 12 0 0 1 80 72H70" strokeWidth="6" />
      <path d="M16 38H74V72A16 16 0 0 1 58 88H32A16 16 0 0 1 16 72Z" fill={CORAL} />
      <path d="M16 38H74V50H16Z" fill="#ffffff" />
      <path d="M34 28C28 20 40 18 34 8M54 28C48 20 60 18 54 8" stroke="#ffffff" strokeWidth="4" />
    </>
  ),
  network: (
    <>
      <path d="M20 26L50 50L20 76M50 50L80 24M50 50L82 74M20 26L80 24" stroke="#ffffff" strokeWidth="5" />
      <circle cx="20" cy="26" r="12" fill={GOLD} />
      <circle cx="80" cy="24" r="12" fill={SALMON} />
      <circle cx="20" cy="76" r="12" fill={VIOLET} />
      <circle cx="82" cy="74" r="12" fill={CORAL} />
      <circle cx="50" cy="50" r="15" fill={LIME} />
    </>
  ),
  idea: (
    <>
      <path d="M50 8A30 30 0 0 0 33 63C37 66 38 70 38 74H62C62 70 63 66 67 63A30 30 0 0 0 50 8Z" fill={GOLD} />
      <path d="M41 42L46 50L50 40L54 50L59 42M50 50V74" />
      <path d="M38 74H62V84A8 8 0 0 1 54 92H46A8 8 0 0 1 38 84Z" fill="#ffffff" />
      <path d="M38 82H62" />
    </>
  ),
};

export const STICKERS = Object.keys(DRAWINGS);

export function Sticker({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 100 100" className="block w-full h-auto" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {DRAWINGS[name]}
    </svg>
  );
}
