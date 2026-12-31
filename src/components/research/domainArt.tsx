/** Drawings for the research domains, 320 × 200. Lines marked `route-flow` move while a domain is open. */
const INK = '#0f0f1c';

/** The 5 × 5 grid of spatial cells, with a learned path to the goal. */
function Learning() {
  const values = [2, 3, 4, 6, 9, 1, 3, 5, 7, 7, 1, 2, 5, 6, 4, 1, 3, 4, 3, 2, 3, 2, 1, 1, 1];
  return (
    <>
      {values.map((value, cell) => (
        <rect key={cell} x={62 + (cell % 5) * 40} y={2 + Math.floor(cell / 5) * 40} width="36" height="36" rx="9" fill="#ffffff" fillOpacity={0.12 + value * 0.09} />
      ))}
      <path d="M80 180V140H120V100H160V60H200V20H232" className="route-flow" strokeWidth="5" />
      <circle cx="80" cy="180" r="10" fill={INK} /><path d="M232 32V8l16 7-16 7" fill={INK} />
    </>
  );
}

/** Sensors reporting over the air. */
function Sensors() {
  const nodes = [[40, 150], [92, 60], [140, 130], [196, 40], [214, 156], [284, 96]];
  return (
    <>
      <g strokeOpacity="0.4"><path d="M40 150L92 60 140 130 40 150M92 60L196 40 140 130 214 156 284 96 196 40M214 156L196 40" /></g>
      {[1, 4].map((node) => [22, 38].map((r, ring) => (
        <circle key={`${node}-${r}`} cx={nodes[node][0]} cy={nodes[node][1]} r={r} className="signal" style={{ animationDelay: `${ring * 0.5 + node * 0.2}s` }} />
      )))}
      {nodes.map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="13" fill="#ffffff" /><circle cx={x} cy={y} r="4" fill={INK} /></g>)}
    </>
  );
}

/** Several candidate relays, one chosen. */
function Routing() {
  return (
    <>
      <g strokeOpacity="0.4"><path d="M48 100L160 100 272 100M48 100L160 172 272 100" /></g>
      <path d="M48 100L160 28 272 100" className="route-flow" strokeWidth="5" />
      <circle cx="48" cy="100" r="17" fill={INK} />
      <circle cx="160" cy="28" r="17" fill="#ffffff" /><path d="M152 28l6 6 11-12" />
      <circle cx="160" cy="100" r="14" fill="#ffffff" fillOpacity="0.45" /><circle cx="160" cy="172" r="14" fill="#ffffff" fillOpacity="0.45" />
      <rect x="254" y="82" width="36" height="36" rx="10" fill="#ffffff" /><circle cx="272" cy="100" r="5" fill={INK} />
    </>
  );
}

/** The three residual-energy buckets. */
function Energy() {
  return (
    <>
      {[0.28, 0.6, 1].map((level, index) => (
        <g key={level} transform={`translate(${46 + index * 82} 22)`}>
          <rect x="20" y="-10" width="24" height="12" rx="4" fill={INK} />
          <rect width="64" height="160" rx="16" />
          <rect x="8" y={8 + 144 * (1 - level)} width="48" height={144 * level} rx="9" fill="#ffffff" stroke="none" className="charge" style={{ animationDelay: `${index * 0.15}s` }} />
        </g>
      ))}
      <path d="M246 74l-20 32h16l-6 26 22-34h-17z" fill={INK} strokeWidth="1" />
    </>
  );
}

/** A trusted relay carries traffic; an untrusted one is left out. */
function Trust() {
  return (
    <>
      <path d="M36 62H284" className="route-flow" strokeWidth="5" />
      <path d="M36 62C80 170 110 162 146 162M174 162c44 0 72-10 110-100" strokeOpacity="0.4" strokeDasharray="3 9" />
      <circle cx="36" cy="62" r="14" fill={INK} /><rect x="268" y="46" width="32" height="32" rx="9" fill="#ffffff" />
      <path d="M160 8l46 15v33c0 30-20 48-46 60-26-12-46-30-46-60V23z" fill="#ffffff" /><path d="M140 60l14 14 27-30" strokeWidth="6" />
      <circle cx="160" cy="166" r="18" /><path d="M153 159l14 14M167 159l-14 14" />
    </>
  );
}

/** Four objectives pulling on one decision. */
function Balance() {
  return (
    <>
      {[30, 55, 80].map((r) => <path key={r} d={`M160 ${100 - r}L${160 + r} 100 160 ${100 + r} ${160 - r} 100z`} strokeOpacity="0.4" />)}
      <path d="M160 20v160M80 100h160" strokeOpacity="0.4" />
      <path d="M160 34L222 100 160 152 98 100z" fill="#ffffff" fillOpacity="0.85" className="weigh" />
      <circle cx="160" cy="100" r="6" fill={INK} />
      <g fill={INK} stroke="none" fontSize="14" fontWeight="600" className="font-sans"><text x="160" y="12" textAnchor="middle">Energy</text><text x="248" y="105">Trust</text><text x="160" y="198" textAnchor="middle">Stability</text><text x="72" y="105" textAnchor="end">Cost</text></g>
    </>
  );
}

export const DOMAIN_ART: Record<string, () => React.ReactNode> = {
  'Reinforcement Learning': Learning,
  'Wireless Sensor Networks': Sensors,
  'Intelligent Routing': Routing,
  'Energy Efficiency': Energy,
  'Network Security': Trust,
  'Multi-objective Optimization': Balance,
};
