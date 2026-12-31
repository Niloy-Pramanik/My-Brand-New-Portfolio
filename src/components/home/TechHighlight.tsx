import { ScrollShift } from '@/components/shared/ScrollShift';
import { SkillCard } from '@/components/skill/SkillCard';
import { TOOLS } from '@/lib/data';
import { GOLD, LIME, SALMON } from '@/lib/palette';

const HIGHLIGHTS = [
  { category: 'Core Programming', color: LIME },
  { category: 'Backend', color: SALMON },
  { category: 'Databases and APIs', color: GOLD },
];

/** The skills-page cards, each rising a little later than the one before it. */
export function TechHighlight() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 min-[87.5rem]:grid-cols-3 gap-x-4 gap-y-6">
      {HIGHLIGHTS.map(({ category, color }, index) => {
        const group = TOOLS.find((tool) => tool.category === category);
        const last = index === HIGHLIGHTS.length - 1;
        return group && (
          <ScrollShift key={category} y={60 + index * 90} className={last ? 'sm:col-span-2 min-[87.5rem]:col-span-1' : ''}>
            <SkillCard group={group} color={color} />
          </ScrollShift>
        );
      })}
    </div>
  );
}
