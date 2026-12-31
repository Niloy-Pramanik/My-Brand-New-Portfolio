'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { DOMAIN_ART } from '@/components/research/domainArt';
import { FOCUS_AREAS } from '@/lib/data';
import { CORAL, GOLD, LIME, SALMON, VIOLET } from '@/lib/palette';

const COLORS = [VIOLET, LIME, SALMON, GOLD, CORAL, '#ffffff'];

/** Six colour strips, one open at a time: side by side on wide screens, stacked on narrow ones. */
export function DomainGallery() {
  const [open, setOpen] = useState(0);

  // Stacked rows can fold away again. Side by side, one strip always stays open.
  const toggle = (index: number) => {
    const stacked = !window.matchMedia('(min-width: 80rem)').matches;
    setOpen(stacked && index === open ? -1 : index);
  };

  return (
    <div className="domains-box">
    <ul className="domains">
      {FOCUS_AREAS.map((area, index) => {
        const Art = DOMAIN_ART[area.title];
        const isOpen = index === open;
        return (
          <li
            key={area.title}
            className="domain"
            data-open={isOpen || undefined}
            style={{ backgroundColor: COLORS[index % COLORS.length] }}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(index)}
          >
            <h3 className="domain__title">
              <button type="button" aria-expanded={isOpen} aria-controls={`domain-${index}`} onClick={() => toggle(index)}>
                <span>{area.title}</span>
                <Plus size={22} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </h3>
            <div id={`domain-${index}`} className="domain__body" inert={!isOpen}>
              <div className="domain__inner">
                <svg viewBox="-4 -4 328 208" aria-hidden="true" className="domain__art" fill="none" stroke="#0f0f1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  {Art && <Art />}
                </svg>
                <p>{area.description}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
    </div>
  );
}
