import { TECH_ICONS } from '@/components/shared/techIcons';
import { TOOLS } from '@/lib/data';

const BRANDED = TOOLS.flatMap((group) => group.items.map((item) => item.name)).filter((name) => TECH_ICONS[name]);
const MIDDLE = Math.ceil(BRANDED.length / 2);
const ROWS = [BRANDED.slice(0, MIDDLE), BRANDED.slice(MIDDLE)];

/** Decorative drifting wall of brand tiles; the same skills are listed in full below. */
export function TechWall() {
  return (
    <div
      aria-hidden="true"
      className="-mx-4 sm:mx-0 overflow-hidden flex flex-col gap-3 md:gap-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      {ROWS.map((row, index) => (
        <div key={index} className={`tile-track flex w-max ${index % 2 ? 'tile-track-reverse' : ''}`}>
          {[...row, ...row].map((name, position) => (
            <span
              key={`${name}-${position}`}
              className="mr-3 md:mr-4 w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-white flex items-center justify-center shrink-0 [&>svg]:w-7 [&>svg]:h-7 md:[&>svg]:w-10 md:[&>svg]:h-10"
            >
              {TECH_ICONS[name]}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
