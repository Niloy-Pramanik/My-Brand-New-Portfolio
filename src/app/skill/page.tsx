import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/shared/PageHero';
import { PageSection } from '@/components/shared/PageSection';
import { ScrollShift } from '@/components/shared/ScrollShift';
import { FundamentalsCard } from '@/components/skill/FundamentalsCard';
import { SkillCard } from '@/components/skill/SkillCard';
import { TechWall } from '@/components/skill/TechWall';
import { TOOLS } from '@/lib/data';
import { GOLD, LIME, SALMON, VIOLET } from '@/lib/palette';

export const metadata = pageMetadata('Skills — Niloy Pramanik', 'Core programming, computer science foundations, AI and machine learning interests, and familiar project technologies.', '/skill');

const CORE_COLORS = [LIME, SALMON, GOLD, VIOLET];
const FAMILIAR_COLORS = [VIOLET, LIME, SALMON];

const byTier = (tier: (typeof TOOLS)[number]['tier']) => TOOLS.filter((group) => group.tier === tier);

export default function SkillsPage() {
  // Widest group first, so the row reads from the largest card to the smallest.
  const familiar = byTier('familiar').sort((a, b) => b.items.length - a.items.length);

  return (
    <div className="page-shell">
      <PageHero
        line1="TECHNICAL"
        line2="SKILLS"
        description="The languages, systems and ideas I build with, and the projects where I put them to work."
        aside={<TechWall />}
      />

      <PageSection line1="CORE" line2="STACK" description="What I reach for first when I build software and AI projects.">
        {/* Every second card hangs lower, so the grid reserves that drop at the bottom. */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-5 gap-y-7 md:pb-16">
          {byTier('core').map((group, index) => (
            <div key={group.category} className={index % 2 ? 'md:translate-y-16' : ''}>
              <ScrollShift y={50 + index * 55} className="h-full">
                <SkillCard group={group} color={CORE_COLORS[index % CORE_COLORS.length]} />
              </ScrollShift>
            </div>
          ))}
        </div>
      </PageSection>

      {byTier('fundamentals').map((group) => <ScrollShift key={group.category} scale={0.86}><FundamentalsCard group={group} /></ScrollShift>)}

      <PageSection line1="ALSO" line2="FAMILIAR" description="Tools and technologies I have worked with in projects.">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-5 gap-y-7 xl:pb-16">
          {familiar.map((group, index) => {
            const wide = group.items.length > 7;
            return (
              <div key={group.category} className={`${wide ? 'md:col-span-2' : ''} ${index === 1 ? 'xl:translate-y-16' : ''}`}>
                <ScrollShift y={70} rotate={(index - 1) * 4} className="h-full">
                  <SkillCard group={group} color={FAMILIAR_COLORS[index % FAMILIAR_COLORS.length]} wide={wide} />
                </ScrollShift>
              </div>
            );
          })}
        </div>
      </PageSection>
    </div>
  );
}
