import { AwardStack } from '@/components/certificates/AwardStack';
import { ExperienceBlock } from '@/components/shared/ExperienceBlock';
import { PageHero } from '@/components/shared/PageHero';
import { PageSection } from '@/components/shared/PageSection';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Experience — Niloy Pramanik', 'Ongoing remote internship at FlyRank AI and project achievements.', '/experience');

export default function ExperiencePage() {
  return (
    <div className="page-shell">
      <PageHero line1="PROFESSIONAL" line2="EXPERIENCE" aside={<ExperienceBlock />} />
      <PageSection line1="PROJECT" line2="AWARDS">
        <AwardStack />
      </PageSection>
    </div>
  );
}
