'use client';

import { useState } from 'react';
import { ACTIONS, LINKS, NODES, SINK, SOURCE, planRoute } from '@/components/research/relayModel';

export function RelayNetwork() {
  const [selected, setSelected] = useState(0);
  const action = ACTIONS[selected];
  const path = planRoute(action);
  const points = [...path.map((index) => NODES[index]), SINK];
  const line = points.map(({ x, y }) => `${x},${y}`).join(' ');
  const hops = path.length;

  return (
    <figure className="rounded-3xl bg-sawad-card-dark p-3 md:p-5">
      <svg viewBox="0 0 600 390" className="w-full h-auto" role="img" aria-label={`Sensor network. ${action.name} routing reaches the sink in ${hops} ${hops === 1 ? 'hop' : 'hops'}.`}>
        <g stroke="#ffffff" strokeOpacity="0.09">
          {LINKS.map(([a, b]) => <line key={`${a}-${b}`} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} />)}
        </g>
        <polyline points={line} fill="none" stroke="#e8622c" strokeOpacity="0.35" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={line} fill="none" stroke="#ff8a57" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" className="route-flow" />
        {NODES.map((node, index) => {
          const onPath = path.includes(index);
          const level = action.shows ? node[action.shows] : 0.4;
          return (
            <circle
              key={index}
              cx={node.x}
              cy={node.y}
              r={onPath ? 11 : 8}
              fill={onPath ? '#e8622c' : '#ffffff'}
              fillOpacity={onPath ? 1 : 0.08 + level ** 2 * 0.85}
              stroke="#222222"
              strokeWidth="3"
              className="transition-all duration-300"
            />
          );
        })}
        <rect x={SINK.x - 17} y={SINK.y - 17} width="34" height="34" rx="9" fill="#c8ee44" />
        <g fill="#ffffff" className="font-sans text-[24px] md:text-[15px]">
          <text x={SINK.x} y={SINK.y - 28} textAnchor="middle">Sink</text>
          <text x={NODES[SOURCE].x} y={NODES[SOURCE].y + 38} textAnchor="middle">Source</text>
        </g>
      </svg>
      <figcaption className="px-2 pb-2">
        <div role="group" aria-label="Routing action" className="flex flex-wrap gap-1.5">
          {ACTIONS.map((entry, index) => (
            <button
              key={entry.name}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={`min-h-11 px-3.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                index === selected ? 'bg-white text-[#1a1a2e]' : 'bg-white/5 text-sawad-muted-strong hover:bg-white/10 hover:text-white'
              }`}
            >
              {entry.name}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 min-h-10 text-sm leading-snug text-sawad-muted-strong">
          <span className="text-white font-medium">{hops} {hops === 1 ? 'hop' : 'hops'}.</span> {action.note}
        </p>
        <p className="mt-1 text-xs text-sawad-muted">Simplified illustration of the seven routing actions, not simulation output.</p>
      </figcaption>
    </figure>
  );
}
