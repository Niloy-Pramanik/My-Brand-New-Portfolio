/**
 * Toy sensor field used by the research page illustration.
 * It mirrors the shape of the MERIT-RP action space (six forwarding heuristics
 * plus direct transmission, at most six hops) and is not simulation output.
 */
export interface SensorNode { x: number; y: number; energy: number; trust: number; stability: number }

export const SINK = { x: 540, y: 60 };
export const SOURCE = 0;
const RANGE = 150;
const MAX_HOPS = 6;

export const NODES: SensorNode[] = [
  { x: 40, y: 330, energy: 0.7, trust: 0.8, stability: 0.7 },
  { x: 118, y: 250, energy: 0.25, trust: 0.9, stability: 0.5 },
  { x: 150, y: 350, energy: 0.95, trust: 0.45, stability: 0.6 },
  { x: 78, y: 200, energy: 0.6, trust: 0.35, stability: 0.95 },
  { x: 172, y: 292, energy: 0.5, trust: 0.6, stability: 0.3 },
  { x: 208, y: 196, energy: 0.35, trust: 0.95, stability: 0.4 },
  { x: 262, y: 330, energy: 0.9, trust: 0.5, stability: 0.55 },
  { x: 150, y: 112, energy: 0.45, trust: 0.4, stability: 0.9 },
  { x: 290, y: 232, energy: 0.3, trust: 0.55, stability: 0.35 },
  { x: 258, y: 78, energy: 0.55, trust: 0.5, stability: 0.92 },
  { x: 328, y: 142, energy: 0.4, trust: 0.92, stability: 0.45 },
  { x: 378, y: 290, energy: 0.92, trust: 0.4, stability: 0.5 },
  { x: 402, y: 206, energy: 0.6, trust: 0.5, stability: 0.4 },
  { x: 368, y: 50, energy: 0.5, trust: 0.45, stability: 0.96 },
  { x: 442, y: 118, energy: 0.35, trust: 0.9, stability: 0.5 },
  { x: 486, y: 226, energy: 0.96, trust: 0.55, stability: 0.45 },
  { x: 462, y: 340, energy: 0.7, trust: 0.6, stability: 0.6 },
  { x: 546, y: 316, energy: 0.5, trust: 0.7, stability: 0.7 },
  { x: 48, y: 86, energy: 0.8, trust: 0.6, stability: 0.5 },
];

const distance = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

type Score = (from: SensorNode, to: SensorNode) => number;
const progress: Score = (from, to) => (distance(from, SINK) - distance(to, SINK)) / RANGE;
const cost: Score = (from, to) => (distance(from, to) / RANGE) ** 2;

export interface RoutingAction {
  name: string;
  note: string;
  /** Node attribute shown as brightness while this action is selected. */
  shows?: 'energy' | 'trust' | 'stability';
  score?: Score;
}

export const ACTIONS: RoutingAction[] = [
  { name: 'Balanced', note: 'Weighs every objective together.', score: (a, b) => progress(a, b) + b.energy + b.trust + b.stability - cost(a, b) },
  { name: 'Progress', note: 'Picks the relay closest to the sink.', score: progress },
  { name: 'Energy', note: 'Prefers relays with the most energy left. Brighter means more.', shows: 'energy', score: (_, b) => b.energy },
  { name: 'Trust', note: 'Prefers relays with the highest trust. Brighter means more.', shows: 'trust', score: (_, b) => b.trust },
  { name: 'Stability', note: 'Prefers relays with the steadiest links. Brighter means steadier.', shows: 'stability', score: (_, b) => b.stability },
  { name: 'Cost', note: 'Keeps each transmission short.', score: (a, b) => -cost(a, b) },
  { name: 'Direct', note: 'Skips relays and transmits straight to the sink.' },
];

/** Greedy relay path: only relays in range that move closer to the sink are considered. */
export function planRoute({ score }: RoutingAction): number[] {
  const path = [SOURCE];
  while (score && path.length < MAX_HOPS) {
    const from = NODES[path[path.length - 1]];
    if (distance(from, SINK) <= RANGE) break;
    const next = NODES
      .map((node, index) => ({ node, index }))
      .filter(({ node }) => distance(from, node) <= RANGE && progress(from, node) > 0.12)
      .sort((a, b) => score(from, b.node) - score(from, a.node))[0];
    if (!next) break;
    path.push(next.index);
  }
  return path;
}

export const LINKS = NODES.flatMap((a, i) =>
  NODES.slice(i + 1).flatMap((b, offset) => (distance(a, b) <= 118 ? [[i, i + 1 + offset] as const] : []))
);
