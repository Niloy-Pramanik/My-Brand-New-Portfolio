import { Check, Database, Activity, Package, RadioTower } from 'lucide-react';
import { FALLBACK_ICONS, FEATURE_ICONS } from '@/components/projects/detail/featureIcons';
import { Live } from '@/components/shared/Live';
import { Reveal } from '@/components/shared/Reveal';
import { TECH_ICONS } from '@/components/shared/techIcons';
import { WindowCard } from '@/components/shared/WindowCard';
import { CONCEPT_ICONS } from '@/components/skill/conceptIcons';
import { GOLD } from '@/lib/palette';

/** Large rows that fill with the project's colour. */
export function FeatureRows({ features }: { features: string[] }) {
  return (
    <ul className="border-b border-white/15">
      {features.map((feature) => {
        const Icon = FEATURE_ICONS[feature] ?? FALLBACK_ICONS.feature;
        return (
          <li key={feature}>
            <Reveal>
              <Live zone="row" className="feature-row">
                <span aria-hidden="true" className="feature-row__icon"><Icon strokeWidth={1.8} /></span>
                <span className="font-display font-extrabold text-xl md:text-[1.75rem] leading-[1.12] tracking-[-0.03em] text-balance">{feature}</span>
              </Live>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

/** Technologies as keyboard keys. */
const EXTRA_ICONS = { ...CONCEPT_ICONS, 'Wireless Sensor Networks': RadioTower, 'JDBC': Database, 'Signals': Activity, 'Zustand': Package };

export function TechKeys({ tech }: { tech: string[] }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
      {tech.map((name, index) => {
        const Icon = EXTRA_ICONS[name as keyof typeof EXTRA_ICONS] ?? FALLBACK_ICONS.tech;
        return (
          <Reveal as="li" key={name} from="zoom" delay={(index % 4) * 0.07} className="h-full">
            <div className="tech-key">
              <span aria-hidden="true" className="[&>svg]:w-9 [&>svg]:h-9 md:[&>svg]:w-11 md:[&>svg]:h-11">{TECH_ICONS[name] ?? <Icon strokeWidth={1.7} />}</span>
              <span className="font-display font-bold text-base md:text-lg leading-[1.1] tracking-tight">{name}</span>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}

export function Contributions({ items, color, ink, pale }: { items: string[]; color: string; ink: string; pale: boolean }) {
  return (
    <WindowCard color={color} pale={pale} className="px-6 pt-8 pb-12 md:px-12 md:pt-12 md:pb-20">
      <ul className="grid gap-5 md:gap-6" style={{ color: ink }}>
        {items.map((item) => (
          <li key={item} className="flex gap-4 md:gap-6">
            <span aria-hidden="true" className="w-9 h-9 md:w-12 md:h-12 rounded-[34%] bg-[#0f0f1c] text-white grid place-items-center shrink-0"><Check size={22} strokeWidth={3} /></span>
            <p className={`font-display font-bold tracking-tight leading-snug self-center text-pretty ${items.length > 1 ? 'text-xl md:text-3xl' : 'text-lg md:text-[1.625rem]'}`}>{item}</p>
          </li>
        ))}
      </ul>
    </WindowCard>
  );
}

const TILTS = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-[0.6deg]'];

/** Trade-offs and limits, pinned up as paper notes. */
export function EngineeringNotes({ notes }: { notes: string[] }) {
  return (
    <ul className={`grid gap-5 md:gap-6 ${notes.length > 1 ? 'md:grid-cols-2' : ''}`}>
      {notes.map((note, index) => (
        <Reveal as="li" key={note} from="tilt" delay={index * 0.1} className={index === 2 ? 'md:col-span-2' : ''}>
          <div className={`note ${TILTS[index % TILTS.length]}`} style={{ backgroundColor: index % 2 ? '#ffffff' : GOLD }}>
            <p>{note}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
