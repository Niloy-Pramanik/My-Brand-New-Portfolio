import { TECH_ICONS } from '@/components/shared/techIcons';

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Longest names first, so "Spring Boot" wins over a shorter match inside it. */
const NAMES = Object.keys(TECH_ICONS).filter((name) => name.length > 2).sort((a, b) => b.length - a.length);
const PATTERN = new RegExp(`(?<![\\w.])(${NAMES.map(escape).join('|')})(?![\\w])`, 'g');

/** Running text in which every known technology carries its logo. */
export function RichText({ children }: { children: string }) {
  return children.split(PATTERN).map((part, index) => (
    index % 2
      ? (
        <span key={index} className="whitespace-nowrap font-semibold text-white">
          <span className="inline-grid place-items-center w-[1.35em] h-[1.35em] mr-[0.35em] rounded-[0.35em] bg-white align-[-0.3em] [&>svg]:w-[0.95em] [&>svg]:h-[0.95em]" aria-hidden="true">{TECH_ICONS[part]}</span>
          {part}
        </span>
      )
      : part
  ));
}
