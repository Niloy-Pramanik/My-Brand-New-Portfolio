import { Box } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { TECH_ICONS } from '@/components/shared/techIcons';
import { CategoryIcon } from '@/components/skill/CategoryIcon';
import { CONCEPT_ICONS } from '@/components/skill/conceptIcons';
import { SkillMeter } from '@/components/skill/SkillMeter';
import { PROJECTS, slugify, type ToolGroup, type ToolItem } from '@/lib/data';

function usedIn(name: string) {
  const titles = PROJECTS.filter((project) => project.tech.includes(name)).map((project) => project.title);
  if (titles.length === 0) return null;
  return titles.length > 1 ? `Used in ${titles[0]} and ${titles.length - 1} more` : `Used in ${titles[0]}`;
}

/** `roomy` rows add the description, so cards with few skills stand as tall as the rest. */
function SkillLine({ item, roomy }: { item: ToolItem; roomy: boolean }) {
  const Concept = CONCEPT_ICONS[item.name] ?? Box;
  const evidence = usedIn(item.name);

  return (
    <li className="swap-host">
      <div className="flex items-center gap-3">
        <span className={`rounded-[10px] bg-white flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5 ${roomy ? 'w-11 h-11' : 'w-8 h-8'}`}>
          {TECH_ICONS[item.name] ?? <Concept strokeWidth={1.9} aria-hidden="true" />}
        </span>
        <div className="min-w-0 flex-1">
          {roomy && <h4 className="font-display font-bold text-lg leading-tight tracking-tight">{item.name}</h4>}
          <div className={`swap ${roomy ? 'text-sm leading-snug' : 'items-center gap-0!'}`}>
            {roomy ? <p>{item.description}</p> : <h4 className="font-display font-bold text-[15px] leading-[1.15] tracking-tight">{item.name}</h4>}
            {evidence && <p className="text-[13px] leading-snug font-medium">{evidence}</p>}
          </div>
        </div>
        {item.level !== undefined && <span className="text-sm font-semibold tabular-nums self-center">{item.level}%</span>}
      </div>
      {item.level !== undefined && <div className="mt-2"><SkillMeter name={item.name} level={item.level} /></div>}
    </li>
  );
}

export function SkillCard({ group, color, wide = false }: { group: ToolGroup; color: string; wide?: boolean }) {
  const roomy = group.items.length <= 4;

  return (
    <Reveal className="h-full">
      <section id={slugify(group.category)} className="outline-card scroll-mt-28">
        <div className="outline-card__block flex flex-col px-6 pt-7 pb-[3.75rem]" style={{ backgroundColor: color }}>
          <CategoryIcon category={group.category} />
          <h3 className="font-display font-extrabold text-[1.75rem] leading-none tracking-[-0.03em] mt-5 text-balance">{group.category.replace(' — Familiarity', '')}</h3>
          {group.description && <p className="text-sm leading-snug mt-3">{group.description}</p>}
          <ul className={`mt-auto pt-8 grid gap-x-8 ${roomy ? 'gap-y-6' : 'gap-y-4'} ${wide ? 'sm:grid-cols-2' : ''}`}>
            {group.items.map((item) => <SkillLine key={item.name} item={item} roomy={roomy} />)}
          </ul>
        </div>
        <span aria-hidden="true" className="outline-card__line" />
      </section>
    </Reveal>
  );
}
