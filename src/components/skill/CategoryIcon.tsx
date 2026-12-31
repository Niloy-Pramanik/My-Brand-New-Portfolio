/** Line drawings of a small app window, one per skill category. */
const CONTENTS: Record<string, React.ReactNode> = {
  'Core Programming': <><path d="M27 27l-8 8 8 8M49 27l8 8-8 8" /><path d="M42 24l-8 22" /></>,
  'Backend': <><rect x="14" y="22" width="48" height="11" rx="3" /><rect x="14" y="38" width="48" height="11" rx="3" /><path d="M20 27.5h.1M26 27.5h.1M20 43.5h.1M26 43.5h.1M44 27.5h12M44 43.5h12" /></>,
  'Databases and APIs': <><ellipse cx="26" cy="26" rx="11" ry="4.5" /><path d="M15 26v17c0 2.5 5 4.5 11 4.5s11-2 11-4.5V26M15 34.5c0 2.5 5 4.5 11 4.5s11-2 11-4.5" /><path d="M43 29h18M43 36h12M43 43h18" /></>,
  'Artificial Intelligence and Machine Learning': <><path d="M20 27l17-3M20 27l17 11M20 44l17-20M20 44l17-6M37 24l18 11M37 38l18-3M20 44l17 5M37 49l18-14" /><g fill="currentColor"><circle cx="19" cy="27" r="3" /><circle cx="19" cy="44" r="3" /><circle cx="38" cy="24" r="3" /><circle cx="38" cy="37" r="3" /><circle cx="38" cy="49" r="3" /><circle cx="56" cy="35" r="3" /></g></>,
  'Technologies (Familiar)': <><rect x="13" y="22" width="18" height="28" rx="4" /><rect x="36" y="22" width="26" height="11" rx="4" /><path d="M36 40h26M36 47h17" /></>,
  'Development Tools': <><path d="M16 27l8 7-8 7M29 43h14" /><rect x="50" y="25" width="11" height="20" rx="3" /></>,
  'Emerging Technologies — Familiarity': <><path d="M15 24h20M15 31h14M15 38h11M15 45h16" /><circle cx="47" cy="34" r="9" /><path d="M54 41l7 7" /></>,
};

export function CategoryIcon({ category }: { category: string }) {
  return (
    <svg viewBox="0 0 76 56" aria-hidden="true" className="w-[4.75rem] h-14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="72" height="52" rx="6" />
      <path d="M2 14h72M8 8h.1M13 8h.1M18 8h.1M26 8h42" />
      {CONTENTS[category]}
    </svg>
  );
}
