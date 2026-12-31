/** Line drawings, one idea per course, on a 120 × 72 canvas. `art-fill` parts brighten when the card is live. */
const DRAWINGS: Record<string, React.ReactNode> = {
  // Binary tree
  'Data Structures and Algorithms': <>
    <path d="M60 12L34 36M60 12l26 24M34 36L20 60M34 36l14 24M86 36L72 60M86 36l14 24" />
    <g className="art-fill"><circle cx="60" cy="12" r="8" /><circle cx="34" cy="36" r="7" /><circle cx="86" cy="36" r="7" />{[20, 48, 72, 100].map((x) => <circle key={x} cx={x} cy="60" r="6" />)}</g>
  </>,
  // Class with attributes, inherited twice
  'Object-Oriented Programming': <>
    <rect x="38" y="4" width="44" height="28" rx="5" className="art-fill" /><path d="M38 13h44M45 20h20M45 26h14" />
    <path d="M60 32v9M28 52V41h64v11" /><rect x="10" y="52" width="36" height="16" rx="4" className="art-fill" /><rect x="74" y="52" width="36" height="16" rx="4" className="art-fill" />
  </>,
  // Interface that two interchangeable parts plug into
  'Advanced Object-Oriented Programming': <>
    <path d="M60 14l19 11v22L60 58 41 47V25z" className="art-fill" /><path d="M41 25l19 11 19-11M60 36v22" />
    <path d="M41 36H28M79 36h13" strokeDasharray="3 5" /><rect x="6" y="26" width="22" height="20" rx="5" /><rect x="92" y="26" width="22" height="20" rx="5" /><path d="M13 36h8M99 36h8" />
  </>,
  // Two sets and their intersection
  'Discrete Mathematics': <>
    <path d="M60 17a25 25 0 0 1 0 38a25 25 0 0 1 0-38z" className="art-fill" /><circle cx="44" cy="36" r="25" /><circle cx="76" cy="36" r="25" /><path d="M31 32v8M27 36h8M85 36h8" />
  </>,
  // Processes sharing time slices
  'Operating Systems': <>
    <path d="M14 6v56h94" />
    <g className="art-fill"><rect x="20" y="10" width="26" height="11" rx="4" /><rect x="70" y="10" width="18" height="11" rx="4" /><rect x="46" y="27" width="24" height="11" rx="4" /><rect x="30" y="44" width="16" height="11" rx="4" /><rect x="88" y="44" width="16" height="11" rx="4" /></g>
  </>,
  // Hosts around a router
  'Computer Networks': <>
    <path d="M60 36L20 14M60 36l40-22M60 36L20 58M60 36l40 22" /><path d="M31 14h58M31 58h58" strokeDasharray="3 6" />
    <circle cx="60" cy="36" r="12" className="art-fill" /><path d="M54 36h12M62 32l4 4-4 4" />
    <g className="art-fill">{[[9, 6], [89, 6], [9, 50], [89, 50]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="22" height="16" rx="4" />)}</g>
  </>,
  // Shield and lock
  'Computer Security': <>
    <path d="M60 3l28 9v20c0 18-12 30-28 37-16-7-28-19-28-37V12z" /><rect x="47" y="31" width="26" height="20" rx="5" className="art-fill" /><path d="M52 31v-6a8 8 0 0 1 16 0v6M60 39v5" />
  </>,
  // Processor with pins
  'Computer Architecture': <>
    <path d="M48 12V4M60 12V4M72 12V4M48 68v-8M60 68v-8M72 68v-8M36 24h-8M36 36h-8M36 48h-8M92 24h-8M92 36h-8M92 48h-8" /><rect x="36" y="12" width="48" height="48" rx="8" /><rect x="47" y="23" width="26" height="26" rx="5" className="art-fill" /><path d="M54 36h12M60 30v12" />
  </>,
  // Store and one of its tables
  'Database Management Systems': <>
    <path d="M10 16v38c0 5 9 9 20 9s20-4 20-9V16M10 35c0 5 9 9 20 9s20-4 20-9" /><ellipse cx="30" cy="16" rx="20" ry="9" className="art-fill" />
    <path d="M50 35h14" strokeDasharray="3 5" /><rect x="66" y="12" width="46" height="48" rx="6" /><path d="M66 26h46M66 43h46M82 26v34" /><path d="M72 12h34a6 6 0 0 1 6 6v8H66v-8a6 6 0 0 1 6-6z" className="art-fill" />
  </>,
  // Branch that merges back
  'Software Engineering': <>
    <path d="M8 52h104M24 52c14 0 12-32 28-32h20c16 0 14 32 28 32" /><g className="art-fill"><circle cx="24" cy="52" r="7" /><circle cx="52" cy="20" r="7" /><circle cx="74" cy="20" r="7" /><circle cx="62" cy="52" r="7" /><circle cx="98" cy="52" r="7" /></g>
  </>,
  // Flow chart with a decision
  'System Analysis and Design': <>
    <path d="M32 36h12M76 36h12M60 52v14h42V46" /><rect x="6" y="26" width="26" height="20" rx="5" /><path d="M60 20l16 16-16 16-16-16z" className="art-fill" /><rect x="88" y="26" width="26" height="20" rx="5" /><path d="M39 32l5 4-5 4M83 32l5 4-5 4" />
  </>,
  // Small neural network
  'Artificial Intelligence': <>
    <path d="M22 20l38-10M22 20l38 16M22 20l38 42M22 52l38-42M22 52l38-16M22 52l38 10M60 10l38 26M60 36h38M60 62l38-26" />
    <g className="art-fill"><circle cx="22" cy="20" r="7" /><circle cx="22" cy="52" r="7" /><circle cx="60" cy="10" r="7" /><circle cx="60" cy="36" r="7" /><circle cx="60" cy="62" r="7" /><circle cx="98" cy="36" r="8" /></g>
  </>,
  // Page and its markup
  'Web Programming': <>
    <rect x="16" y="6" width="88" height="60" rx="8" /><path d="M24 6h72a8 8 0 0 1 8 8v7H16v-7a8 8 0 0 1 8-8z" className="art-fill" /><path d="M25 13.5h.1M33 13.5h.1M41 13.5h.1M48 35l-9 9 9 9M72 35l9 9-9 9M64 32l-8 24" />
  </>,
};

export function SubjectArt({ subject }: { subject: string }) {
  return (
    <svg viewBox="0 0 120 72" aria-hidden="true" className="art-body w-32 md:w-36 h-auto overflow-visible" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      {DRAWINGS[subject]}
    </svg>
  );
}
