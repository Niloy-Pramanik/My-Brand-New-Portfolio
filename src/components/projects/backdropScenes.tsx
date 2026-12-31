/**
 * Illustrated scenes behind project screenshots, one per kind of project.
 * Each is drawn on an 800 × 500 canvas and cropped to fill. The screenshot covers
 * the lower right, so the detail that matters sits along the top and left.
 */

const INK = '#1a1a2e';
const LIME = '#c8ee44';
const CORAL = '#e8622c';

/** Wireless sensor field: radio rings, links and one highlighted relay route. */
function Network() {
  const nodes = [[70, 420], [150, 300], [60, 190], [230, 190], [180, 60], [330, 95], [310, 300], [450, 40], [470, 190], [590, 100], [620, 270], [730, 50], [740, 200], [420, 400], [600, 420], [745, 370], [250, 440]];
  const links = [[0, 1], [1, 2], [2, 4], [1, 3], [3, 4], [3, 5], [4, 5], [5, 7], [5, 8], [3, 6], [6, 8], [8, 9], [7, 9], [9, 11], [9, 12], [8, 10], [10, 12], [6, 13], [13, 14], [10, 14], [14, 15], [10, 15], [1, 16], [16, 13], [0, 16], [2, 3]];
  const route = [0, 1, 3, 5, 9, 11].map((i) => nodes[i].join(',')).join(' ');
  return (
    <>
      <rect width="800" height="500" fill={CORAL} />
      <g fill="none" stroke={INK} strokeOpacity="0.16" strokeWidth="2">
        {[60, 130, 210, 300, 400, 510, 630].map((r) => <circle key={r} cx="730" cy="50" r={r} />)}
      </g>
      <g stroke={INK} strokeOpacity="0.45" strokeWidth="2">
        {links.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
      </g>
      <polyline points={route} fill="none" stroke={LIME} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      {nodes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="13" fill={INK} stroke={CORAL} strokeWidth="5" />)}
      <rect x="704" y="24" width="52" height="52" rx="14" fill={LIME} stroke={INK} strokeWidth="6" />
    </>
  );
}

/** Project board: columns of task cards, some done, one in progress. */
function Board() {
  const columns = [[96, 130, 84, 110], [120, 84, 140, 90], [84, 116, 96, 130], [136, 92, 120, 84], [90, 130, 84, 120]];
  return (
    <>
      <rect width="800" height="500" fill={LIME} />
      <g transform="rotate(-9 400 250) translate(-40 -70)">
        {columns.map((cards, column) => {
          let y = 24 + (column % 2) * 34;
          return (
            <g key={column}>
              <rect x={column * 184} y={y - 20} width="168" height="760" rx="20" fill={INK} fillOpacity="0.09" />
              {cards.map((height, index) => {
                const top = y;
                y += height + 14;
                const active = (column === 1 && index === 0) || (column === 3 && index === 1);
                const dark = (column + index) % 4 === 3;
                const ink = dark || active ? '#ffffff' : INK;
                return (
                  <g key={index}>
                    <rect x={column * 184 + 12} y={top} width="144" height={height} rx="12" fill={active ? CORAL : dark ? INK : '#ffffff'} />
                    <circle cx={column * 184 + 34} cy={top + 24} r="8" fill={index === 2 ? ink : 'none'} stroke={ink} strokeWidth="3" />
                    <rect x={column * 184 + 52} y={top + 19} width="84" height="10" rx="5" fill={ink} />
                    <rect x={column * 184 + 26} y={top + 46} width="112" height="7" rx="3.5" fill={ink} fillOpacity="0.35" />
                    {height > 88 && <rect x={column * 184 + 26} y={top + 62} width="76" height="7" rx="3.5" fill={ink} fillOpacity="0.35" />}
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    </>
  );
}

function Frond({ x, y, angle, length, fill }: { x: number; y: number; angle: number; length: number; fill: string }) {
  const steps = Array.from({ length: 13 }, (_, i) => i / 12);
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={fill} strokeLinecap="round" fill="none">
      <path d={`M0 0 Q ${length * 0.5} ${-length * 0.16} ${length} 0`} strokeWidth="7" />
      {steps.map((t) => {
        const px = Math.round(length * t);
        const py = Math.round(-length * 0.32 * t * (1 - t));
        const reach = Math.round(length * 0.36 * Math.sin(Math.PI * (0.15 + t * 0.8)));
        return <path key={t} d={`M${px} ${py} l${Math.round(reach * 0.6)} ${-reach} M${px} ${py} l${Math.round(reach * 0.6)} ${reach}`} strokeWidth="11" />;
      })}
    </g>
  );
}

function Coconut({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#6b4226" />
      <circle r={r * 0.86} fill="#fffaf0" />
      <circle r={r * 0.58} fill="#d9efe0" />
      <path d={`M${-r * 0.36} ${-r * 0.2} A ${r * 0.42} ${r * 0.42} 0 0 1 ${r * 0.05} ${-r * 0.42}`} fill="none" stroke="#ffffff" strokeWidth={r * 0.09} strokeLinecap="round" />
    </g>
  );
}

/** Coconut shop: palm fronds, sun and split coconuts. */
function Tropical() {
  return (
    <>
      <rect width="800" height="500" fill="#0f6b43" />
      <circle cx="610" cy="60" r="150" fill={LIME} />
      <Frond x={-20} y={-10} angle={48} length={330} fill="#0a4a2e" />
      <Frond x={-30} y={20} angle={16} length={380} fill="#2f9a5f" />
      <Frond x={-20} y={60} angle={76} length={360} fill="#2f9a5f" />
      <Frond x={820} y={-20} angle={148} length={330} fill="#0a4a2e" />
      <Frond x={830} y={30} angle={118} length={400} fill="#2f9a5f" />
      <Frond x={300} y={540} angle={-128} length={300} fill="#0a4a2e" />
      <Coconut x={84} y={404} r={72} />
      <Coconut x={420} y={62} r={48} />
      <Coconut x={728} y={440} r={64} />
    </>
  );
}

function Person({ x, y, w, h, tile, skin, shirt, active }: { x: number; y: number; w: number; h: number; tile: string; skin: string; shirt: string; active?: boolean }) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 180 130" preserveAspectRatio="xMidYMid slice">
      <rect x="4" y="4" width="172" height="122" rx="18" fill={tile} stroke={active ? CORAL : 'none'} strokeWidth="8" />
      <path d="M44 122 C 44 92, 64 84, 90 84 S 136 92, 136 122 Z" fill={shirt} />
      <circle cx="90" cy="56" r="25" fill={skin} />
      <path d="M64 54 C 62 24, 118 24, 116 54 C 106 44, 78 46, 64 54 Z" fill={INK} />
    </svg>
  );
}

const TILES = ['#8f84ff', '#2a1fa8', '#ffb59a', LIME, '#ffffff'];
const SKINS = ['#c98a5e', '#f0c29c', '#8a5636'];
const SHIRTS = [CORAL, INK, '#4636e3', '#ffc53d'];

/** Remote hiring: a full interview call, with one speaker and one assessment checklist. */
function Interview() {
  return (
    <>
      <rect width="800" height="500" fill="#4636e3" />
      {Array.from({ length: 25 }, (_, index) => {
        const column = index % 5;
        const row = Math.floor(index / 5);
        const x = 8 + column * 158;
        const y = 10 + row * 118;
        if (index === 3 || index === 10) {
          return (
            <g key={index} transform={`translate(${x} ${y})`}>
              <rect x="3" y="3" width="146" height="104" rx="15" fill="#ffffff" />
              {[0, 1, 2].map((line) => (
                <g key={line} transform={`translate(18 ${17 + line * 28})`}>
                  <rect width="20" height="20" rx="6" fill={line < 2 ? CORAL : '#dedbf7'} />
                  {line < 2 && <path d="M5 10 l4 4 l6 -8" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
                  <rect x="30" y="6" width={[82, 62, 74][line]} height="8" rx="4" fill={INK} fillOpacity={line < 2 ? 0.8 : 0.3} />
                </g>
              ))}
            </g>
          );
        }
        return (
          <Person
            key={index}
            x={x}
            y={y}
            w={152}
            h={110}
            tile={TILES[(column + row * 2) % TILES.length]}
            skin={SKINS[(column * 2 + row) % SKINS.length]}
            shirt={SHIRTS[(column + row * 3) % SHIRTS.length]}
            active={index === 1 || index === 14}
          />
        );
      })}
    </>
  );
}

function Bubble({ x, y, w, lines, fill, ink, right }: { x: number; y: number; w: number; lines: number[]; fill: string; ink: string; right?: boolean }) {
  const h = 32 + lines.length * 20;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={right ? `M${w - 46} ${h - 6} l34 30 l-4 -44 Z` : `M46 ${h - 6} l-34 30 l4 -44 Z`} fill={fill} />
      <rect width={w} height={h} rx="24" fill={fill} />
      {lines.map((line, index) => <rect key={index} x="24" y={22 + index * 20} width={line} height="9" rx="4.5" fill={ink} fillOpacity={index ? 0.4 : 0.85} />)}
    </g>
  );
}

/** Side conversations branching off a main thread. */
function Chat() {
  return (
    <>
      <rect width="800" height="500" fill="#ffc53d" />
      <g fill="none" stroke={INK} strokeOpacity="0.5" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round">
        <path d="M250 70 C 330 40, 340 130, 440 84" /><path d="M90 150 C 40 210, 50 250, 80 280" /><path d="M640 90 C 760 120, 760 260, 730 330" />
      </g>
      <Bubble x={26} y={26} w={236} lines={[180, 140, 100]} fill="#ffffff" ink={INK} />
      <Bubble x={420} y={22} w={230} lines={[170, 120]} fill={CORAL} ink="#ffffff" right />
      <Bubble x={22} y={222} w={150} lines={[100, 70]} fill={INK} ink="#ffffff" right />
      <Bubble x={26} y={368} w={250} lines={[190, 150, 170]} fill="#ffffff" ink={INK} />
      <Bubble x={690} y={26} w={180} lines={[130, 90, 110]} fill="#ffffff" ink={INK} />
      <Bubble x={560} y={400} w={224} lines={[160, 110]} fill={INK} ink="#ffffff" right />
    </>
  );
}

function Detection({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const c = 24;
  return (
    <path
      d={`M${x} ${y + c} V${y} H${x + c} M${x + w - c} ${y} H${x + w} V${y + c} M${x + w} ${y + h - c} V${y + h} H${x + w - c} M${x + c} ${y + h} H${x} V${y + h - c}`}
      fill="none" stroke={LIME} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
    />
  );
}

/** Road seen from above, with cracks and potholes picked out by a detector. */
function Road() {
  return (
    <>
      <rect width="800" height="500" fill="#8a9a5b" />
      <g transform="rotate(-14 400 250)">
        <rect x="-120" y="-60" width="1040" height="560" fill="#3d4248" />
        <g fill="#ffffff" fillOpacity="0.85"><rect x="-120" y="-44" width="1040" height="9" /><rect x="-120" y="470" width="1040" height="9" /></g>
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-110 + i * 118} y="196" width="70" height="13" rx="3" fill="#ffc53d" />)}
      </g>
      <g fill="none" stroke="#1d2024" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M250 60 l34 26 l-10 30 l42 20 l12 34 M284 86 l40 -14" /><path d="M560 110 l-30 30 l16 26 l-34 30 M530 140 l-34 -8" /><path d="M60 330 l40 -14 l24 28 l44 -10" />
      </g>
      <path d="M84 146 C 70 104, 124 84, 158 98 S 220 112, 208 152 S 160 190, 128 184 S 92 176, 84 146 Z" fill="#17191c" />
      <path d="M104 146 C 98 122, 132 110, 156 118 S 192 130, 184 152 S 150 172, 132 168 S 108 162, 104 146 Z" fill="#6d5a45" />
      <path d="M598 66 C 590 34, 646 22, 678 36 S 716 78, 690 94 S 606 100, 598 66 Z" fill="#17191c" />
      <path d="M44 428 C 40 398, 96 390, 122 404 S 140 446, 112 456 S 48 456, 44 428 Z" fill="#17191c" />
      <Detection x={58} y={72} w={176} h={128} /><Detection x={574} y={14} w={148} h={98} /><Detection x={24} y={376} w={132} h={98} />
    </>
  );
}

/** Portfolio: the site's own blocks, stripes and heavy type. */
function Studio() {
  return (
    <>
      <defs>
        <pattern id="studio-stripes" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="22" fill={INK} fillOpacity="0.12" /></pattern>
      </defs>
      <rect width="800" height="500" fill="#f3eee7" />
      <rect x="24" y="24" width="236" height="150" rx="22" fill={CORAL} /><rect x="130" y="24" width="130" height="150" fill="url(#studio-stripes)" />
      <text x="42" y="146" fontSize="118" className="font-display font-black" fill={INK} letterSpacing="-7">NP</text>
      <rect x="280" y="24" width="300" height="78" rx="22" fill={INK} />
      <rect x="306" y="48" width="150" height="12" rx="6" fill="#ffffff" /><rect x="306" y="70" width="96" height="9" rx="4.5" fill="#ffffff" fillOpacity="0.4" />
      <rect x="600" y="24" width="176" height="206" rx="22" fill={LIME} /><rect x="700" y="24" width="76" height="206" fill="url(#studio-stripes)" />
      <circle cx="96" cy="262" r="68" fill={LIME} /><path d="M96 194 a68 68 0 0 1 0 136 Z" fill={INK} />
      <rect x="24" y="350" width="236" height="126" rx="22" fill={INK} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={48 + i * 50} y={440 - i * 18} width="34" height={16 + i * 18} rx="7" fill={i === 3 ? CORAL : '#ffffff'} />)}
      <rect x="600" y="250" width="176" height="226" rx="22" fill={CORAL} />
    </>
  );
}

export const SCENES = { network: Network, board: Board, tropical: Tropical, interview: Interview, chat: Chat, road: Road, studio: Studio };
